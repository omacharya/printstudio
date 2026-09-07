/* =========================================================================
   STUDIO BOOT — connects the Designer Studio to the published configuration
   -------------------------------------------------------------------------
   Loaded after app.js. Applies the owner's settings on open, then listens for
   changes so a Publish in the admin lands here without a reload.

     index.html              → published settings (what customers see)
     index.html?preview=1    → draft settings (the admin's live preview)
   ========================================================================= */

(() => {
  const PREVIEW = new URLSearchParams(location.search).has('preview');

  const current = () => PREVIEW
    ? StudioConfig.resolveDraft(productId())
    : StudioConfig.resolvePublished(productId());

  function productId() {
    try { return State && State.doc ? State.doc.product.id : null; } catch { return null; }
  }

  /* --------------------------------------------------------------- margins
     The owner's safe and cut margins override the product's own defaults, so
     moving a slider in the admin visibly moves the guides here.             */
  function applyMargins(cfg) {
    if (!window.PRODUCTS) return;
    PRODUCTS.forEach(p => {
      if (p.__origSafe === undefined) { p.__origSafe = p.safe; p.__origBleed = p.bleed; }
      p.safe = cfg.general.safeMarginIn;
      p.bleed = cfg.general.cutMarginIn;
    });
  }

  /* ------------------------------------------------------------ zoom range */
  let zoomPatched = false;
  function patchZoom(cfg) {
    if (zoomPatched || typeof window.setZoom !== 'function') return;
    const original = window.setZoom;
    window.setZoom = function (z, fit) {
      const L = window.STUDIO_LIMITS || {};
      const min = L.zoomMin || 0.02, max = L.zoomMax || 6;
      return original.call(this, Math.max(min, Math.min(max, z)), fit);
    };
    zoomPatched = true;
  }

  /* --------------------------------------------- default toggles on opening */
  let firstApply = true;
  function applyDefaults(cfg) {
    if (!firstApply || typeof State === 'undefined') return;
    firstApply = false;
    State.guides = cfg.general.showGuidesByDefault;
    State.mockup = cfg.general.showMockupByDefault;
    State.rulers = cfg.general.showRulersByDefault;
    const sync = (sel, on, cls) => {
      const el = document.querySelector(sel);
      if (el) el.classList.toggle('on', on);
      if (cls) document.querySelector('#app').classList.toggle(cls, !on);
    };
    sync('#btnGuides', State.guides);
    sync('#btnMockup', State.mockup);
    sync('#btnRulers', State.rulers, 'no-rulers');
  }

  /* ------------------------------------------------------------------ apply */
  function applyAll(reason) {
    const cfg = current();
    applyMargins(cfg);
    patchZoom(cfg);
    StudioConfig.apply(cfg);
    applyDefaults(cfg);
    if (typeof buildTemplates === 'function') { try { buildTemplates(); } catch {} }
    if (typeof fullRefresh === 'function') { try { fullRefresh(); } catch {} }
    decorateFavourites();
    if (reason === 'published') banner('Settings updated by the print shop');
  }

  /* ------------------------------------------------------------ favourites
     Swatches are painted with an inline background, so the simplest reliable
     match is on the computed rgb() string. A MutationObserver catches every
     swatch grid the studio builds, including the ones inside popovers.      */
  const hexToRgb = hex => {
    let h = String(hex).replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const n = parseInt(h, 16);
    return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
  };

  function decorateFavourites(root = document) {
    const favs = (window.STUDIO_FAVOURITES || []).map(hexToRgb);
    if (!favs.length) return;
    root.querySelectorAll('.sw').forEach(el => {
      const bg = el.style.backgroundColor;
      el.classList.toggle('fav', favs.includes(bg));
      if (favs.includes(bg) && !el.title) el.title = 'Favourite colour';
    });
  }

  function watchSwatches() {
    const obs = new MutationObserver(records => {
      for (const r of records) {
        for (const node of r.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.classList && node.classList.contains('sw')) decorateFavourites(node.parentNode);
          else if (node.querySelector && node.querySelector('.sw')) decorateFavourites(node);
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
    decorateFavourites();
  }

  /* ----------------------------------------------------------------- banner */
  function banner(text) {
    let el = document.querySelector('#studioLiveNote');
    if (!el) {
      el = document.createElement('div');
      el.id = 'studioLiveNote';
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(banner._t);
    banner._t = setTimeout(() => el.classList.remove('show'), 3000);
  }

  function previewChrome() {
    if (!PREVIEW) return;
    document.documentElement.classList.add('is-preview');
    const tag = document.createElement('div');
    tag.id = 'previewTag';
    tag.textContent = 'Draft preview';
    document.body.appendChild(tag);
    /* the first-run welcome is for customers, not for the owner's preview pane */
    try { localStorage.setItem('navibutech.printstudio.seen', '1'); } catch {}
    const close = () => document.querySelectorAll('.modal-back.open')
      .forEach(m => m.classList.remove('open'));
    close();
    setTimeout(close, 600);
    setTimeout(close, 1200);
  }

  /* ================================================================ authoring
     The admin sends the owner here to draw a template:
       index.html?author=1&product=bizcard[&tpl=<id>]
     They design as normal, then save it straight back into the library.      */
  const params = new URLSearchParams(location.search);
  const AUTHOR = params.has('author');

  function startAuthoring() {
    if (!AUTHOR) return;
    document.documentElement.classList.add('is-authoring');

    const wantedProduct = params.get('product');
    const editingId = params.get('tpl');
    const draft = StudioConfig.getDraft();
    const existing = editingId ? draft.templates.find(t => t.id === editingId) : null;

    /* load the product, then the design being edited */
    const product = PRODUCTS.find(p => p.id === (existing ? existing.productId : wantedProduct));
    if (product && typeof State !== 'undefined') {
      State.doc.setProduct(product);
      State.sel = null;
      if (existing && existing.document && existing.document.sides.length) {
        try { applyTemplate(State.doc, existing.document); } catch (e) { console.warn(e); }
      }
      if (typeof buildProducts === 'function') buildProducts();
      if (typeof buildTemplates === 'function') buildTemplates();
      if (typeof fullRefresh === 'function') fullRefresh();
    }

    const bar = document.createElement('div');
    bar.id = 'authorBar';
    bar.innerHTML = `
      <div class="author-what">
        <b>${existing ? 'Editing template' : 'Creating a template'}</b>
        <span>${product ? product.name : 'Product'} · design it, then save it to the library</span>
      </div>
      <input id="authorName" type="text" placeholder="Template name"
             value="${existing ? String(existing.name).replace(/"/g, '&quot;') : ''}"
             aria-label="Template name">
      <button class="author-btn ghost" id="authorCancel">Cancel</button>
      <button class="author-btn" id="authorSave">Save as template</button>`;
    document.body.appendChild(bar);

    const done = () => {
      if (window.opener && !window.opener.closed) {
        try { window.opener.postMessage({ __printstudioTemplateSaved: true }, '*'); } catch {}
        window.close();
      }
      location.href = 'admin.html#templates';
    };

    document.querySelector('#authorCancel').onclick = () => {
      if (confirm('Discard this template?')) done();
    };

    document.querySelector('#authorSave').onclick = () => {
      const nameEl = document.querySelector('#authorName');
      const name = nameEl.value.trim();
      if (!name) { nameEl.focus(); flashAuthor('Give the template a name first.'); return; }
      if (!State.doc.objects.length && State.doc.sides.every(s => !s.objects.length)) {
        flashAuthor('Add something to the design first.'); return;
      }
      const document_ = designToTemplate(State.doc);
      const d = StudioConfig.getDraft();
      if (existing) {
        d.templates = d.templates.map(t => t.id === existing.id
          ? { ...t, name, document: document_, updatedAt: new Date().toISOString() } : t);
      } else {
        d.templates = [...d.templates, {
          id: 'tpl-' + Math.random().toString(36).slice(2, 8),
          name,
          type: State.doc.product.name,
          productId: State.doc.product.id,
          source: 'admin', ownerUserId: null,
          visibility: 'all', sharedWith: [],
          enabled: true, createdAt: new Date().toISOString(),
          document: document_
        }];
      }
      StudioConfig.replaceDraft(d);
      flashAuthor('Saved to the template library.');
      setTimeout(done, 700);
    };
  }

  function flashAuthor(text) {
    let el = document.querySelector('#authorFlash');
    if (!el) {
      el = document.createElement('div');
      el.id = 'authorFlash';
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(flashAuthor._t);
    flashAuthor._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ------------------------------------------------------------------- init */
  function init() {
    previewChrome();
    watchSwatches();
    applyAll('init');
    startAuthoring();

    StudioConfig.subscribe(msg => {
      if (!msg) return;
      if (PREVIEW && (msg.type === 'draft' || msg.type === 'published')) applyAll('draft');
      if (!PREVIEW && msg.type === 'published') applyAll('published');
    });

    /* the product can change inside the studio, which changes which overrides apply */
    document.addEventListener('click', e => {
      if (e.target.closest('.prod')) setTimeout(() => applyAll('product'), 60);
    }, true);
  }

  /* app.js boots on DOMContentLoaded; run just after it */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 40));
  } else {
    setTimeout(init, 40);
  }
})();
