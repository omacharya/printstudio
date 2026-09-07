/* =========================================================================
   Designer Studio — Admin Panel
   Renders the configuration sections and writes straight into the draft.
   Every edit broadcasts, so the live preview follows as you type.
   Publish promotes the draft, which reaches every open Studio tab.
   ========================================================================= */

(() => {
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>'"]/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));

  const ui = { section: 'general', scope: 'global' };
  const scoped = () => ui.scope !== 'global';
  const cfg = () => StudioConfig.resolveDraft(scoped() ? ui.scope : null);
  const productName = id => (PRODUCTS.find(p => p.id === id) || {}).name || id;

  /* ---------------------------------------------------------------- write */
  function set(patch) {
    if (scoped()) StudioConfig.saveProduct(ui.scope, patch);
    else StudioConfig.saveDraft(patch);
    refreshState();
  }

  function setField(group, key, value) {
    set(group ? { [group]: { [key]: value } } : { [key]: value });
  }

  /* ------------------------------------------------------------- controls */
  function controlFor(group, meta, value) {
    const id = `f_${group}_${meta.key}`;
    if (meta.type === 'bool')
      return `<label class="switch"><input type="checkbox" id="${id}" data-group="${group}"
        data-key="${meta.key}" ${value ? 'checked' : ''}
        aria-label="${esc(meta.name)}"><span></span></label>`;
    if (meta.type === 'number')
      return `<span class="num-unit"><input type="number" id="${id}" data-group="${group}"
        data-key="${meta.key}" step="${meta.step || 1}" value="${value}"
        aria-label="${esc(meta.name)}">${meta.unit ? `<span>${esc(meta.unit)}</span>` : ''}</span>`;
    if (meta.type === 'color')
      return `<input type="color" id="${id}" data-group="${group}" data-key="${meta.key}"
        value="${esc(value)}" aria-label="${esc(meta.name)}">`;
    if (meta.type === 'select')
      return `<select class="ctl" id="${id}" data-group="${group}" data-key="${meta.key}"
        aria-label="${esc(meta.name)}">${meta.options.map(o =>
          `<option ${String(o) === String(value) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    if (meta.type === 'list')
      return `<input type="text" id="${id}" data-group="${group}" data-key="${meta.key}"
        data-list="1" value="${esc((value || []).join(', '))}" aria-label="${esc(meta.name)}">`;
    return '';
  }

  function settingsTable(group, title, note) {
    const c = cfg();
    const rows = StudioConfig.SETTINGS[group];
    const over = scoped() && c._overridden.includes(group);
    return `
      <div class="card">
        <div class="card-head">
          <div><h2>${esc(title)}</h2><p>${esc(note)}</p></div>
          ${over ? '<span class="badge draft">Overridden for this product</span>' : ''}
        </div>
        <table class="settings">
          <thead><tr><th>Setting</th><th>What it does</th><th style="text-align:right">Value</th></tr></thead>
          <tbody>
            ${rows.map(meta => `
              <tr>
                <td class="set-name">${esc(meta.name)}</td>
                <td class="set-desc">${esc(meta.desc)}</td>
                <td class="set-value">${controlFor(group, meta, c[group][meta.key])}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  /* ------------------------------------------------------------- sections */
  const sections = {

    general: () => settingsTable('general', 'General settings',
      'What a customer is allowed to do, and how the print guides appear.'),

    canvas: () => settingsTable('canvas', 'Canvas and zoom',
      'How the working area behaves when the studio opens.'),

    toppanel: () => panelTable('topPanel', 'Top panel',
      'The buttons across the top of the studio. Order runs left to right within each position.'),

    leftpanel: () => panelTable('leftPanel', 'Left panel',
      'The tool rail down the left of the studio. A tool switched off in General settings stays hidden here.'),

    themes: () => {
      const c = cfg();
      return `
      <div class="card">
        <div class="card-head"><div><h2>Studio theme</h2>
          <p>Applies to the whole studio interface. The customer's artwork is unaffected.</p></div></div>
        <div class="card-body"><div class="tiles">
          ${StudioConfig.THEMES.map(t => `
            <button class="tile ${c.theme === t.id ? 'selected' : ''}" data-theme="${t.id}"
                    aria-pressed="${c.theme === t.id}">
              <span class="swatchbar">${themeSwatch(t.id)}</span>
              <b>${esc(t.name)}</b><small>${esc(t.note)}</small>
            </button>`).join('')}
        </div></div>
      </div>`;
    },

    palettes: () => {
      const c = cfg();
      return `
      <div class="card">
        <div class="card-head"><div><h2>Colour palettes</h2>
          <p>A restricted palette replaces the colour picker entirely, so a customer can only choose
             approved colours.</p></div></div>
        <div class="card-body">
          <div class="tiles">
            <button class="tile ${!c.activePaletteId ? 'selected' : ''}" data-palette=""
                    aria-pressed="${!c.activePaletteId}">
              <span class="chips">${['#17324d','#2f6b9a','#c0392b','#f5b301','#15803d','#ffffff','#000000','#9ec5e0']
                .map(h => `<i style="background:${h}"></i>`).join('')}</span>
              <b>No restriction</b><small>All 32 swatches and a free colour picker</small>
            </button>
            ${c.palettes.map(p => `
              <button class="tile ${c.activePaletteId === p.id ? 'selected' : ''}" data-palette="${p.id}"
                      aria-pressed="${c.activePaletteId === p.id}">
                <span class="chips">${p.colors.map(col =>
                  `<i style="background:${esc(col.hex)}" title="${esc(col.name)}"></i>`).join('')}</span>
                <b>${esc(p.name)}</b><small>${p.colors.length} colours</small>
              </button>`).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><div><h2>Add a palette</h2>
          <p>Enter hex values, comma separated. CMYK conversion happens when the file is produced.</p></div></div>
        <div class="card-body">
          <form class="inline-form" id="paletteForm">
            <label>Palette name<input type="text" name="name" placeholder="Client brand" required></label>
            <label class="full">Colours<input type="text" name="colors"
              placeholder="#17324d, #f5b301, #ffffff" required></label>
            <div><button class="btn-sm solid" type="submit">Create palette</button></div>
          </form>
        </div>
      </div>`;
    },

    fonts: () => {
      const c = cfg();
      const complete = f => Object.values(f.formats).every(Boolean);
      return `
      <div class="notice warn">
        <b>A font needs every format before it can be published</b>
        Web draws the studio, print embeds into the production file, and mobile covers phones and
        tablets. If one is missing the font silently falls back on that device, and the printed piece
        stops matching the proof the customer approved.
      </div>

      <div class="card">
        <div class="card-head"><div><h2>Fonts</h2>
          <p>Only published fonts appear in the customer's font list.</p></div></div>
        <table class="grid">
          <thead><tr>
            <th>Font</th><th>Web</th><th>Print</th><th>Mobile</th>
            <th>Licence</th><th>Status</th><th></th>
          </tr></thead>
          <tbody>
            ${c.fonts.map(f => `
              <tr class="${f.published ? '' : 'row-muted'}">
                <td><b style="font-family:${f.css};font-size:14px">${esc(f.family)}</b>
                    <small>${esc(f.css)}</small></td>
                ${['web','print','mobile'].map(k => `<td>
                  <label class="switch"><input type="checkbox" data-font="${f.id}" data-format="${k}"
                    ${f.formats[k] ? 'checked' : ''} aria-label="${esc(f.family)} ${k} format">
                    <span></span></label></td>`).join('')}
                <td><input type="text" data-font-licence="${f.id}" value="${esc(f.licence)}"
                      placeholder="Not recorded" aria-label="Licence for ${esc(f.family)}"></td>
                <td>${f.published ? '<span class="badge live">Published</span>'
                                  : '<span class="badge">Draft</span>'}</td>
                <td><button class="btn-sm" data-font-toggle="${f.id}"
                      ${!f.published && (!complete(f) || !f.licence.trim())
                        ? 'disabled title="Supply every format and a licence first"' : ''}>
                      ${f.published ? 'Unpublish' : 'Publish'}</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-head"><div><h2>Add a font</h2>
          <p>The print shop is responsible for holding a licence that permits embedding.</p></div></div>
        <div class="card-body">
          <form class="inline-form" id="fontForm">
            <label>Family name<input type="text" name="family" placeholder="Montserrat" required></label>
            <label>CSS stack<input type="text" name="css" placeholder="Montserrat, Arial, sans-serif" required></label>
            <label>Licence<input type="text" name="licence" placeholder="Licensed for embedding"></label>
            <div><button class="btn-sm solid" type="submit">Add as draft</button></div>
          </form>
        </div>
      </div>`;
    },

    labels: () => {
      const c = cfg();
      return `
      <div class="card">
        <div class="card-head"><div><h2>Language text references</h2>
          <p>Rename anything the customer reads. Leave a field empty to keep the default wording.</p></div></div>
        <table class="grid">
          <thead><tr><th>Where</th><th>Default wording</th><th>Your wording</th><th>Tooltip</th></tr></thead>
          <tbody>
            ${StudioConfig.LABEL_CATALOGUE.map(item => {
              const cur = c.labels[item.id] || {};
              return `<tr>
                <td><small style="margin:0">${esc(item.context)}</small></td>
                <td>${esc(item.def)}</td>
                <td><input type="text" data-label="${item.id}" value="${esc(cur.label || '')}"
                      placeholder="${esc(item.def)}" aria-label="Wording for ${esc(item.def)}"></td>
                <td><input type="text" data-tooltip="${item.id}"
                      value="${esc((cur.tooltip && cur.tooltip.text) || '')}"
                      placeholder="—" aria-label="Tooltip for ${esc(item.def)}"></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>`;
    },

    layouts: () => {
      const c = cfg();
      const pid = scoped() ? ui.scope : PRODUCTS[0].id;
      const product = PRODUCTS.find(p => p.id === pid);
      const tpls = TEMPLATES.filter(t => t.product === pid);
      return `
      <div class="card">
        <div class="card-head"><div><h2>Page-wise layouts — ${esc(product.name)}</h2>
          <p>Offer a starting layout for each side, so the customer personalises instead of facing a
             blank canvas.</p></div></div>
        <table class="grid">
          <thead><tr><th>Side</th><th>Layouts offered</th><th style="width:280px">Add a layout</th></tr></thead>
          <tbody>
            ${product.sides.map(side => {
              const mine = c.layouts.filter(l => l.productId === pid && l.page === side);
              return `<tr>
                <td><b>${esc(side)}</b></td>
                <td>${mine.length ? mine.map(l =>
                      `<span class="badge live" style="margin-right:5px">${esc(l.name)}
                       <button class="linkbtn" data-layout-remove="${l.id}"
                         style="margin-left:5px;font-size:11px">remove</button></span>`).join('')
                    : '<small style="margin:0">None — the customer starts from blank.</small>'}</td>
                <td>
                  <div style="display:flex;gap:6px">
                    <select data-layout-select="${esc(side)}" style="flex:1">
                      <option value="">Choose a design…</option>
                      ${tpls.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}
                    </select>
                    <button class="btn-sm" data-layout-add="${esc(side)}" data-product="${pid}">Add</button>
                  </div>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
      ${!scoped() ? `<div class="notice"><b>Showing the first product</b>
        Switch “Settings apply to” at the top to configure layouts for another product.</div>` : ''}`;
    },

    products: () => {
      const draft = StudioConfig.getDraft();
      return `
      <div class="card">
        <div class="card-head"><div><h2>Products</h2>
          <p>Every product uses the store settings unless it has its own overrides.</p></div></div>
        <table class="grid">
          <thead><tr><th>Product</th><th>Size</th><th>Sides</th><th>Overrides</th><th></th></tr></thead>
          <tbody>
            ${PRODUCTS.map(p => {
              const ov = draft.perProduct[p.id];
              const keys = ov ? Object.keys(ov) : [];
              return `<tr>
                <td><b>${esc(p.icon)} ${esc(p.name)}</b><small>${esc(p.blurb)}</small></td>
                <td>${p.w} × ${p.h} in</td>
                <td>${p.sides.join(' / ')}</td>
                <td>${keys.length
                  ? keys.map(k => `<span class="badge draft" style="margin-right:4px">${esc(k)}</span>`).join('')
                  : '<small style="margin:0">Uses store settings</small>'}</td>
                <td style="text-align:right;white-space:nowrap">
                  <button class="btn-sm" data-edit-product="${p.id}">Edit settings</button>
                  ${keys.length ? `<button class="btn-sm danger" data-reset-product="${p.id}"
                    style="margin-left:5px">Reset</button>` : ''}
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>`;
    }
  };

  function panelTable(which, title, note) {
    const c = cfg();
    const list = [...c[which]].sort((a, b) => a.order - b.order);
    const hasPos = which === 'topPanel';
    return `
      <div class="card">
        <div class="card-head"><div><h2>${esc(title)}</h2><p>${esc(note)}</p></div>
          <button class="btn-sm solid" data-save-panel="${which}">Save order</button></div>
        <table class="grid">
          <thead><tr><th>Item</th><th style="width:90px">Order</th>
            ${hasPos ? '<th style="width:120px">Position</th>' : ''}
            <th style="width:90px">Visible</th></tr></thead>
          <tbody>
            ${list.map(item => `
              <tr data-panel-row="${item.id}">
                <td><b>${esc(item.label)}</b><small>${esc(item.id)}</small></td>
                <td><input type="number" min="1" value="${item.order}" data-order="${item.id}"
                      aria-label="Order for ${esc(item.label)}"></td>
                ${hasPos ? `<td><select data-position="${item.id}" aria-label="Position for ${esc(item.label)}">
                  ${['left','center','right'].map(p =>
                    `<option ${p === item.position ? 'selected' : ''}>${p}</option>`).join('')}
                </select></td>` : ''}
                <td><label class="switch"><input type="checkbox" data-visible="${item.id}"
                  ${item.visible ? 'checked' : ''} aria-label="Show ${esc(item.label)}"><span></span></label></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  const themeSwatch = id => ({
    default: '<i style="background:#17324d"></i><i style="background:#2f6b9a"></i><i style="background:#eef2f6"></i>',
    dark:    '<i style="background:#0b1017"></i><i style="background:#1c2733"></i><i style="background:#4b6b86"></i>',
    basic:   '<i style="background:#000000"></i><i style="background:#ffffff"></i><i style="background:#c9ced6"></i>'
  }[id] || '');

  /* ---------------------------------------------------------------- render */
  function render() {
    const c = cfg();
    const problems = StudioConfig.validate(StudioConfig.getDraft());
    const head = {
      general:  ['General settings', 'What a customer can do inside the studio.'],
      canvas:   ['Canvas and zoom', 'The working area and its limits.'],
      toppanel: ['Top panel', 'Buttons across the top of the studio.'],
      leftpanel:['Left panel', 'The tool rail down the left-hand side.'],
      themes:   ['Themes', 'The overall look of the studio interface.'],
      palettes: ['Colour palettes', 'Which colours a customer may use.'],
      fonts:    ['Fonts', 'Which typefaces are available, and whether they are safe to print.'],
      labels:   ['Language text references', 'The wording customers see.'],
      layouts:  ['Page-wise layouts', 'Ready-made starting points, per side.'],
      products: ['Products', 'Which products override the store settings.']
    }[ui.section];

    $('#content').innerHTML = `
      <div class="sec-head"><h1>${esc(head[0])}</h1><p>${esc(head[1])}</p></div>
      ${scoped() ? `<div class="scope-note">
        <b>Editing ${esc(productName(ui.scope))} only.</b>
        Anything changed here overrides the store setting for this product.
        ${c._overridden.length
          ? ` Currently overridden: ${c._overridden.map(k => `<code>${esc(k)}</code>`).join(' ')}.
              <button class="linkbtn" id="btnResetProduct">Reset this product</button>`
          : ' Nothing is overridden yet.'}
      </div>` : ''}
      ${problems.length ? `<div class="notice ${problems.some(p => p.level === 'error') ? 'crit' : 'warn'}">
        <b>${problems.length} item${problems.length > 1 ? 's' : ''} to resolve before publishing</b>
        <ul>${problems.map(p => `<li>${esc(p.message)}</li>`).join('')}</ul>
      </div>` : ''}
      ${sections[ui.section]()}`;

    $$('.sidenav button[data-section]').forEach(b =>
      b.classList.toggle('active', b.dataset.section === ui.section));
    refreshState();
  }

  function refreshState() {
    const dirty = StudioConfig.isDirty();
    const chip = $('#stateChip');
    chip.textContent = dirty ? 'Unpublished changes' : 'Published';
    chip.className = 'state ' + (dirty ? 'dirty' : 'clean');
    $('#btnDiscard').disabled = !dirty;
    const at = StudioConfig.getPublished().publishedAt;
    $('#publishedAt').textContent = at
      ? 'Last published ' + new Date(at).toLocaleString()
      : 'Never published — customers see the defaults.';
  }

  function toast(msg, kind = '') {
    const t = $('#toast');
    t.textContent = msg;
    t.className = 'show ' + kind;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { t.className = ''; }, 3200);
  }

  /* ---------------------------------------------------------------- events */
  function bind() {
    $$('.sidenav button[data-section]').forEach(b =>
      b.onclick = () => { ui.section = b.dataset.section; render(); });

    $('#scopeSelect').onchange = e => { ui.scope = e.target.value; render(); };

    $('#content').addEventListener('input', e => {
      const el = e.target;
      if (el.dataset.group) {
        let v = el.type === 'checkbox' ? el.checked
              : el.type === 'number' ? Number(el.value)
              : el.dataset.list ? el.value.split(',').map(s => s.trim()).filter(Boolean)
                  .map(s => /^\d+(\.\d+)?$/.test(s) ? Number(s) : s)
              : el.value;
        setField(el.dataset.group, el.dataset.key, v);
        return;
      }
      if (el.dataset.label !== undefined || el.dataset.tooltip !== undefined) {
        const id = el.dataset.label || el.dataset.tooltip;
        const c = StudioConfig.getDraft();
        const cur = { ...(c.labels[id] || {}) };
        if (el.dataset.label !== undefined) {
          if (el.value.trim()) cur.label = el.value.trim(); else delete cur.label;
        } else {
          if (el.value.trim()) cur.tooltip = { text: el.value.trim() }; else delete cur.tooltip;
        }
        const labels = { ...c.labels };
        if (Object.keys(cur).length) labels[id] = cur; else delete labels[id];
        const next = StudioConfig.getDraft(); next.labels = labels;
        StudioConfig.replaceDraft(next); refreshState();
        return;
      }
      if (el.dataset.fontLicence !== undefined) {
        const d = StudioConfig.getDraft();
        d.fonts = d.fonts.map(f => f.id === el.dataset.fontLicence ? { ...f, licence: el.value } : f);
        StudioConfig.replaceDraft(d); refreshState();
      }
    });

    $('#content').addEventListener('change', e => {
      const el = e.target;
      if (el.dataset.font && el.dataset.format) {
        const d = StudioConfig.getDraft();
        d.fonts = d.fonts.map(f => f.id === el.dataset.font
          ? { ...f, formats: { ...f.formats, [el.dataset.format]: el.checked } } : f);
        StudioConfig.replaceDraft(d); render();
      }
    });

    $('#content').addEventListener('click', e => {
      const t = e.target.closest('[data-theme],[data-palette],[data-font-toggle],[data-save-panel],' +
        '[data-layout-add],[data-layout-remove],[data-edit-product],[data-reset-product],#btnResetProduct');
      if (!t) return;
      e.preventDefault();

      if (t.dataset.theme !== undefined) { set({ theme: t.dataset.theme }); render();
        toast(`Theme set to ${t.dataset.theme}.`); return; }

      if (t.dataset.palette !== undefined) {
        set({ activePaletteId: t.dataset.palette || null }); render();
        toast(t.dataset.palette ? 'Palette applied — customers now see only these colours.'
                                : 'Colour restriction removed.'); return;
      }

      if (t.dataset.fontToggle) {
        const d = StudioConfig.getDraft();
        let font;
        d.fonts = d.fonts.map(f => f.id === t.dataset.fontToggle
          ? (font = { ...f, published: !f.published }) : f);
        StudioConfig.replaceDraft(d); render();
        toast(font.published ? `${font.family} published.` : `${font.family} withdrawn.`);
        return;
      }

      if (t.dataset.savePanel) {
        const which = t.dataset.savePanel;
        const rows = $$('[data-panel-row]').map(row => {
          const id = row.dataset.panelRow;
          const pos = row.querySelector(`[data-position="${id}"]`);
          return {
            id, label: row.querySelector('b').textContent,
            order: Number(row.querySelector(`[data-order="${id}"]`).value) || 1,
            visible: row.querySelector(`[data-visible="${id}"]`).checked,
            ...(pos ? { position: pos.value } : {})
          };
        });
        set({ [which]: rows }); render(); toast('Panel layout saved.');
        return;
      }

      if (t.dataset.layoutAdd) {
        const sel = $(`[data-layout-select="${t.dataset.layoutAdd}"]`);
        if (!sel.value) { toast('Choose a design first.', 'err'); return; }
        const tpl = TEMPLATES.find(x => x.id === sel.value);
        const d = StudioConfig.getDraft();
        d.layouts = [...d.layouts, { id: 'lay-' + Math.random().toString(36).slice(2, 8),
          productId: t.dataset.product, page: t.dataset.layoutAdd,
          name: tpl.name, templateId: tpl.id }];
        StudioConfig.replaceDraft(d); render();
        toast(`“${tpl.name}” offered on ${t.dataset.layoutAdd}.`);
        return;
      }

      if (t.dataset.layoutRemove) {
        const d = StudioConfig.getDraft();
        d.layouts = d.layouts.filter(l => l.id !== t.dataset.layoutRemove);
        StudioConfig.replaceDraft(d); render(); toast('Layout removed.');
        return;
      }

      if (t.dataset.editProduct) {
        ui.scope = t.dataset.editProduct;
        $('#scopeSelect').value = ui.scope;
        ui.section = 'general'; render();
        toast(`Now editing ${productName(ui.scope)}.`);
        return;
      }

      if (t.dataset.resetProduct || t.id === 'btnResetProduct') {
        const id = t.dataset.resetProduct || ui.scope;
        StudioConfig.clearProduct(id); render();
        toast(`${productName(id)} now follows the store settings.`);
        return;
      }
    });

    $('#content').addEventListener('submit', e => {
      e.preventDefault();
      const form = e.target;
      const fd = new FormData(form);

      if (form.id === 'paletteForm') {
        const colors = String(fd.get('colors')).split(',').map(s => s.trim()).filter(Boolean)
          .filter(s => /^#?[0-9a-f]{3,8}$/i.test(s))
          .map(s => ({ hex: s.startsWith('#') ? s : '#' + s, name: s }));
        if (!colors.length) { toast('Add at least one valid hex colour.', 'err'); return; }
        const d = StudioConfig.getDraft();
        d.palettes = [...d.palettes, { id: 'pal-' + Math.random().toString(36).slice(2, 8),
          name: fd.get('name'), restrict: true, colors }];
        StudioConfig.replaceDraft(d); render();
        toast(`Palette “${fd.get('name')}” created.`);
      }

      if (form.id === 'fontForm') {
        const d = StudioConfig.getDraft();
        d.fonts = [...d.fonts, { id: 'f-' + Math.random().toString(36).slice(2, 8),
          family: fd.get('family'), css: fd.get('css'),
          formats: { web: true, print: false, mobile: false },
          licence: fd.get('licence') || '', published: false }];
        StudioConfig.replaceDraft(d); render();
        toast(`${fd.get('family')} added. Supply every format and a licence, then publish it.`);
      }
    });

    $('#btnPublish').onclick = () => {
      const r = StudioConfig.publish();
      if (!r.ok) {
        toast(`Cannot publish — ${r.problems.length} item${r.problems.length > 1 ? 's' : ''} need attention.`, 'err');
        render();
        return;
      }
      render();
      toast('Published. Every open studio has been updated.', 'ok');
    };

    $('#btnDiscard').onclick = () => {
      if (!confirm('Discard every unpublished change and go back to what customers currently see?')) return;
      StudioConfig.discardDraft(); render(); toast('Draft discarded.');
    };

    $('#btnReset').onclick = () => {
      if (!confirm('Reset every setting back to the factory defaults? This clears the draft only — press Publish to make it live.')) return;
      StudioConfig.replaceDraft(JSON.parse(JSON.stringify(StudioConfig.DEFAULTS)));
      render(); toast('Settings reset to defaults.');
    };

    $('#btnOpenStudio').onclick = () => window.open('index.html', 'printstudio');

    $('#btnTogglePreview').onclick = e => {
      const hidden = document.body.classList.toggle('preview-hidden');
      e.target.textContent = hidden ? 'Show' : 'Hide';
      e.target.setAttribute('aria-expanded', String(!hidden));
    };
  }

  /* ------------------------------------------------------------------ init */
  function init() {
    $('#scopeSelect').innerHTML =
      '<option value="global">All products (store settings)</option>' +
      PRODUCTS.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('');
    bind();
    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
