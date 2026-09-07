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
    if (typeof fullRefresh === 'function') { try { fullRefresh(); } catch {} }
    if (reason === 'published') banner('Settings updated by the print shop');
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

  /* ------------------------------------------------------------------- init */
  function init() {
    previewChrome();
    applyAll('init');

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
