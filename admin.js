/* =========================================================================
   Designer Studio — Admin Panel
   Renders the configuration sections and writes straight into the draft.
   Every edit broadcasts, so the live preview follows as you type.
   Publish promotes the draft, which reaches every open Studio tab.
   ========================================================================= */

(() => {
  const $  = (s, r = document) => r.querySelector(s);

  /* Standalone the studio is the file next door; inside WordPress it is a page
     with the [print_studio] shortcode, whose URL the boot data hands us. */
  const studioUrl = (query = '') => {
    const base = window.NBPS_STUDIO_URL || 'index.html';
    if (!query) return base;
    return base + (base.indexOf('?') > -1 ? '&' : '?') + query;
  };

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
      const favs = (c.favouriteColors || []).map(h => h.toLowerCase());
      const isFav = hex => favs.includes(String(hex).toLowerCase());

      const paletteCard = p => `
        <div class="card">
          <div class="card-head">
            <div><h2>${esc(p.name)}</h2><p>${p.colors.length} colours${
              c.activePaletteId === p.id ? ' · currently applied' : ''}</p></div>
            <div style="display:flex;gap:6px">
              <button class="btn-sm ${c.activePaletteId === p.id ? '' : 'solid'}"
                data-palette="${p.id}"
                data-applied="${c.activePaletteId === p.id ? '1' : ''}">
                ${c.activePaletteId === p.id ? 'Stop restricting' : 'Apply to studio'}</button>
              ${p.id.startsWith('pal-') && !['pal-brand','pal-mono'].includes(p.id)
                ? `<button class="btn-sm danger" data-palette-delete="${p.id}">Delete</button>` : ''}
            </div>
          </div>
          <table class="grid">
            <thead><tr><th style="width:64px">Colour</th><th style="width:140px">Hex code</th>
              <th>Name</th><th style="width:90px">Favourite</th><th style="width:70px"></th></tr></thead>
            <tbody>
              ${p.colors.map((col, i) => `
                <tr>
                  <td><input type="color" data-pal-color="${p.id}" data-i="${i}"
                        value="${esc(col.hex)}" aria-label="Colour ${i + 1} of ${esc(p.name)}"></td>
                  <td><input type="text" data-pal-hex="${p.id}" data-i="${i}" value="${esc(col.hex)}"
                        spellcheck="false" maxlength="7" aria-label="Hex code for ${esc(col.name)}"
                        style="font-family:ui-monospace,Menlo,Consolas,monospace;text-transform:lowercase"></td>
                  <td><input type="text" data-pal-name="${p.id}" data-i="${i}" value="${esc(col.name)}"
                        aria-label="Name for ${esc(col.hex)}"></td>
                  <td><button class="starbtn ${isFav(col.hex) ? 'on' : ''}" data-fav="${esc(col.hex)}"
                        aria-pressed="${isFav(col.hex)}"
                        title="${isFav(col.hex) ? 'Remove from favourites' : 'Mark as a favourite'}">
                        ${isFav(col.hex) ? '★' : '☆'}</button></td>
                  <td><button class="btn-sm danger" data-pal-remove="${p.id}" data-i="${i}">Remove</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
          <div class="card-body" style="border-top:1px solid var(--line-soft)">
            <form class="inline-form" data-add-color="${p.id}">
              <label>Hex code<input type="text" name="hex" placeholder="#2f6b9a" required
                spellcheck="false" style="font-family:ui-monospace,Menlo,Consolas,monospace"></label>
              <label>Name<input type="text" name="name" placeholder="Steel blue"></label>
              <div><button class="btn-sm" type="submit">Add colour</button></div>
            </form>
          </div>
        </div>`;

      return `
      <div class="card">
        <div class="card-head"><div><h2>Favourite colours</h2>
          <p>Starred colours appear first in the studio and are marked with a star, so a customer
             reaches your house colours without hunting.</p></div></div>
        <div class="card-body">
          ${favs.length ? `<div class="favrow">
            ${(c.favouriteColors || []).map(h => `
              <span class="favchip">
                <i style="background:${esc(h)}"></i>
                <code>${esc(h)}</code>
                <button class="linkbtn" data-fav="${esc(h)}" title="Remove from favourites">remove</button>
              </span>`).join('')}
          </div>` : '<p class="empty" style="padding:8px 0">No favourites yet. Star a colour below.</p>'}
          <form class="inline-form" id="favForm" style="margin-top:14px">
            <label>Add a favourite by hex<input type="text" name="hex" placeholder="#c0392b" required
              spellcheck="false" style="font-family:ui-monospace,Menlo,Consolas,monospace"></label>
            <div><button class="btn-sm solid" type="submit">Add favourite</button></div>
          </form>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><div><h2>Restriction</h2>
          <p>With no palette applied the customer gets all 32 swatches and a free colour picker.
             Applying a palette replaces both.</p></div>
          <span class="badge ${c.activePaletteId ? 'draft' : 'live'}">
            ${c.activePaletteId ? 'Restricted' : 'Unrestricted'}</span></div>
      </div>

      ${c.palettes.map(paletteCard).join('')}

      <div class="card">
        <div class="card-head"><div><h2>Add a palette</h2>
          <p>Hex values, comma separated.</p></div></div>
        <div class="card-body">
          <form class="inline-form" id="paletteForm">
            <label>Palette name<input type="text" name="name" placeholder="Client brand" required></label>
            <label class="full">Colours<input type="text" name="colors"
              placeholder="#17324d, #f5b301, #ffffff" required
              spellcheck="false" style="font-family:ui-monospace,Menlo,Consolas,monospace"></label>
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

    templates: () => {
      const c = cfg();
      const users = c.users;
      const uname = id => (users.find(u => u.id === id) || {}).name || 'someone';
      const f = ui.tpl || (ui.tpl = { q: '', product: 'all', origin: 'all', audience: 'all',
                                      state: 'all', view: 'grid' });

      const match = t => {
        if (f.q && !(`${t.name} ${t.type} ${productName(t.productId)}`)
            .toLowerCase().includes(f.q.toLowerCase())) return false;
        if (f.product !== 'all' && t.productId !== f.product) return false;
        if (f.origin !== 'all' && t.source !== f.origin) return false;
        if (f.audience !== 'all') { const want = f.audience === 'everyone' ? 'all' : f.audience; if (t.visibility !== want) return false; }
        if (f.state === 'live' && !t.enabled) return false;
        if (f.state === 'hidden' && t.enabled) return false;
        return true;
      };
      const list = c.templates.filter(match);

      const audienceLabel = t =>
        t.visibility === 'all' ? '<span class="badge live">Everyone</span>'
        : t.visibility === 'private'
          ? `<span class="badge">Private · ${esc(uname(t.ownerUserId))}</span>`
          : `<span class="badge draft">${(t.sharedWith || []).length || 'No'} user${
              (t.sharedWith || []).length === 1 ? '' : 's'}</span>`;

      /* the sharing drawer, shared by both views */
      const sharing = t => ui.sharing !== t.id ? '' : `
        <div class="share-panel">
          <b>Who can use “${esc(t.name)}”?</b>
          <div class="share-modes">
            ${[['all', 'Everyone'], ['users', 'Chosen users'], ['private', 'Private']]
              .map(([v, lbl]) => `<label><input type="radio" name="vis-${t.id}"
                data-tpl-vis="${t.id}" value="${v}" ${t.visibility === v ? 'checked' : ''}> ${lbl}</label>`).join('')}
          </div>
          ${t.visibility === 'users' ? `
            <div class="userpick" data-userpick="${t.id}">
              <div class="userpick-chips">
                ${(t.sharedWith || []).map(id => `<span class="userchip">${esc(uname(id))}
                  <button data-tpl-unshare="${t.id}" data-user="${id}"
                    aria-label="Remove ${esc(uname(id))}">×</button></span>`).join('')
                  || '<small class="empty-inline">Nobody yet — search below.</small>'}
              </div>
              <input type="text" class="userpick-input" data-usersearch="${t.id}"
                     placeholder="Search users by name, email or group…"
                     autocomplete="off" aria-label="Search users to share with">
              <div class="userpick-results" data-userresults="${t.id}" hidden></div>
            </div>` : ''}
          <div class="share-done"><button class="btn-sm solid" data-tpl-share-done="${t.id}">Done</button></div>
        </div>`;

      const actions = t => `
        <button class="btn-sm" data-tpl-edit="${t.id}">Edit design</button>
        <button class="btn-sm" data-tpl-share="${t.id}">Sharing</button>
        <button class="btn-sm" data-tpl-duplicate="${t.id}">Duplicate</button>
        ${t.source !== 'system' ? `<button class="btn-sm danger" data-tpl-delete="${t.id}">Delete</button>` : ''}`;

      const card = t => `
        <figure class="tplcard ${t.enabled ? '' : 'is-hidden'}">
          <div class="tplcard-art" data-thumb="${t.id}" role="img"
               aria-label="Design preview of ${esc(t.name)}"></div>
          <figcaption>
            <div class="tplcard-title">
              <b>${esc(t.name)}</b>
              <label class="switch" title="${t.enabled ? 'Visible to customers' : 'Hidden'}">
                <input type="checkbox" data-tpl-enabled="${t.id}" ${t.enabled ? 'checked' : ''}
                  aria-label="Available: ${esc(t.name)}"><span></span></label>
            </div>
            <p class="tplcard-meta">${esc(productName(t.productId))} · ${esc(t.source)}</p>
            <p class="tplcard-aud">${audienceLabel(t)}</p>
            <div class="tplcard-actions">${actions(t)}</div>
          </figcaption>
          ${sharing(t)}
        </figure>`;

      const row = t => `
        <tr class="${t.enabled ? '' : 'row-muted'}">
          <td style="width:104px"><div class="tplthumb" data-thumb="${t.id}" role="img"
                aria-label="Design preview of ${esc(t.name)}"></div></td>
          <td><b>${esc(t.name)}</b><small>${esc(t.type)}${
            t.ownerUserId ? ' · by ' + esc(uname(t.ownerUserId)) : ''}</small></td>
          <td>${esc(productName(t.productId))}</td>
          <td><span class="badge ${t.source === 'user' ? 'draft' : ''}">${esc(t.source)}</span></td>
          <td>${audienceLabel(t)}</td>
          <td><label class="switch"><input type="checkbox" data-tpl-enabled="${t.id}"
            ${t.enabled ? 'checked' : ''} aria-label="Available: ${esc(t.name)}"><span></span></label></td>
          <td style="text-align:right;white-space:nowrap">${actions(t)}</td>
        </tr>
        ${ui.sharing === t.id ? `<tr><td colspan="7" style="background:var(--steel-50)">${sharing(t)}</td></tr>` : ''}`;

      const sel = (key, opts) => `<select data-tplfilter="${key}" aria-label="Filter by ${key}">
        ${opts.map(([v, l]) => `<option value="${v}" ${f[key] === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}
      </select>`;

      return `
      <div class="card">
        <div class="card-head">
          <div><h2>Template library</h2>
            <p>Ready-made designs a customer can open and personalise. ${list.length} of
               ${c.templates.length} shown.</p></div>
          <div class="viewtoggle">
            <button class="${f.view === 'grid' ? 'on' : ''}" data-tplview="grid"
              aria-pressed="${f.view === 'grid'}">Grid</button>
            <button class="${f.view === 'list' ? 'on' : ''}" data-tplview="list"
              aria-pressed="${f.view === 'list'}">List</button>
          </div>
        </div>

        <div class="filterbar">
          <input type="search" id="tplSearch" value="${esc(f.q)}" placeholder="Search templates…"
                 aria-label="Search templates">
          ${sel('product', [['all', 'Any product'], ...PRODUCTS.map(p => [p.id, p.name])])}
          ${sel('origin', [['all', 'Any origin'], ['system', 'Built in'], ['admin', 'Made by you'], ['user', 'Made by a user']])}
          <select data-tplfilter="audience" aria-label="Filter by audience">
            <option value="all"      ${f.audience === 'all' ? 'selected' : ''}>Any audience</option>
            <option value="everyone" ${f.audience === 'everyone' ? 'selected' : ''}>Everyone</option>
            <option value="users"    ${f.audience === 'users' ? 'selected' : ''}>Chosen users only</option>
            <option value="private"  ${f.audience === 'private' ? 'selected' : ''}>Private</option>
          </select>
          ${sel('state', [['all', 'Live and hidden'], ['live', 'Live only'], ['hidden', 'Hidden only']])}
          ${(f.q || f.product !== 'all' || f.origin !== 'all' || f.audience !== 'all' || f.state !== 'all')
            ? '<button class="linkbtn" data-tplfilter-clear>Clear filters</button>' : ''}
        </div>

        ${list.length === 0
          ? '<div class="empty">No templates match. Try clearing a filter.</div>'
          : f.view === 'grid'
            ? `<div class="card-body"><div class="tplgrid">${list.map(card).join('')}</div></div>`
            : `<table class="grid"><thead><tr>
                 <th>Design</th><th>Template</th><th>Product</th><th>Origin</th>
                 <th>Who can use it</th><th style="width:80px">Live</th><th></th>
               </tr></thead><tbody>${list.map(row).join('')}</tbody></table>`}
      </div>

      <div class="card">
        <div class="card-head"><div><h2>Create a template</h2>
          <p>Choose the product. The studio opens, you design it, then save it back here.</p></div></div>
        <div class="card-body">
          <div class="newtpl">
            ${PRODUCTS.map(p => `
              <button class="newtpl-item" data-new-template="${p.id}">
                <span class="newtpl-icon">${esc(p.icon)}</span>
                <b>${esc(p.name)}</b>
                <small>${p.w} × ${p.h} in · ${p.sides.join(' / ')}</small>
              </button>`).join('')}
          </div>
        </div>
      </div>`;
    },

    users: () => {
      const c = cfg();
      const mine = id => c.templates.filter(t => t.ownerUserId === id);
      const shared = id => c.templates.filter(t =>
        t.visibility === 'all' || (t.visibility === 'users' && (t.sharedWith || []).includes(id)));
      return `
      <div class="card">
        <div class="card-head"><div><h2>Users</h2>
          <p>Demo accounts. The studio acts as whichever account is set as current, so you can see
             exactly what that customer would see.</p></div></div>
        <table class="grid">
          <thead><tr><th>User</th><th>Group</th><th>Their designs</th><th>Templates available</th>
            <th style="width:150px">Studio acts as</th></tr></thead>
          <tbody>
            ${c.users.map(u => `
              <tr>
                <td><b>${esc(u.name)}</b><small>${esc(u.email)}</small></td>
                <td>${esc(u.group)}</td>
                <td>${mine(u.id).length
                  ? mine(u.id).map(t => `<span class="badge draft" style="margin-right:4px">${esc(t.name)}</span>`).join('')
                  : '<small style="margin:0">None saved yet</small>'}</td>
                <td>${shared(u.id).length}</td>
                <td>${c.currentUserId === u.id
                  ? '<span class="badge live">Current</span>'
                  : `<button class="btn-sm" data-user-current="${u.id}">Act as this user</button>`}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-head"><div><h2>Add a user</h2>
          <p>For sharing templates in this demo.</p></div></div>
        <div class="card-body">
          <form class="inline-form" id="userForm">
            <label>Name<input type="text" name="name" placeholder="Bright Signs Ltd" required></label>
            <label>Email<input type="text" name="email" placeholder="hello@brightsigns.test"></label>
            <label>Group<select name="group">
              <option>Retail</option><option>Trade</option><option>Corporate</option></select></label>
            <div><button class="btn-sm solid" type="submit">Add user</button></div>
          </form>
        </div>
      </div>`;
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

  /* ------------------------------------------------------- design previews
     A template is a design, so the admin has to show the design. Each card
     renders the real document through the studio's own engine, which means the
     preview is always exactly what the customer will open.                   */
  function renderThumb(box, template) {
    const product = PRODUCTS.find(p => p.id === template.productId) || PRODUCTS[0];
    const sides = (template.document && template.document.sides) || [];
    if (!sides.length) { box.classList.add('is-empty'); box.textContent = 'Empty design'; return; }

    const doc = new DesignDoc(product);
    try { applyTemplate(doc, { sides }); } catch (e) { box.textContent = 'Preview unavailable'; return; }

    const wide = box.clientWidth || 240;
    const scale = wide / doc.printW;
    const cv = document.createElement('canvas');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(doc.printW * scale * dpr);
    cv.height = Math.round(doc.printH * scale * dpr);
    cv.style.width = '100%';
    cv.style.height = 'auto';
    cv.setAttribute('aria-hidden', 'true');
    const ctx = cv.getContext('2d');
    const opts = { scale: scale * dpr, guides: false, mockup: false, backdrop: false,
                   offset: { x: -doc.pad.l, y: -doc.pad.t } };
    Renderer.draw(ctx, doc, { ...opts, onImageLoad: () => Renderer.draw(ctx, doc, opts) });
    box.innerHTML = '';
    box.appendChild(cv);
  }

  function paintThumbs() {
    const c = cfg();
    $$('[data-thumb]').forEach(box => {
      const t = c.templates.find(x => x.id === box.dataset.thumb);
      if (t) { try { renderThumb(box, t); } catch (e) { console.warn('thumb', e); } }
    });
  }

  /* ------------------------------------------------------ searchable users
     There may be thousands of accounts, so sharing is a type-ahead rather
     than a wall of checkboxes.                                              */
  function userResults(tplId, query) {
    const c = cfg();
    const t = c.templates.find(x => x.id === tplId);
    const taken = new Set(t ? (t.sharedWith || []) : []);
    const q = query.trim().toLowerCase();
    const pool = c.users.filter(u => !taken.has(u.id));
    const hits = (q
      ? pool.filter(u => `${u.name} ${u.email} ${u.group}`.toLowerCase().includes(q))
      : pool).slice(0, 8);
    const box = $(`[data-userresults="${tplId}"]`);
    if (!box) return;
    if (!hits.length) {
      box.innerHTML = `<div class="userpick-none">${
        pool.length ? 'No match' : 'Everyone already has this template'}</div>`;
    } else {
      box.innerHTML = hits.map(u => `
        <button class="userpick-hit" data-tpl-adduser="${tplId}" data-user="${u.id}">
          <b>${esc(u.name)}</b><small>${esc(u.email)} · ${esc(u.group)}</small>
        </button>`).join('') +
        (pool.length > hits.length
          ? `<div class="userpick-none">${pool.length - hits.length} more — keep typing</div>` : '');
    }
    box.hidden = false;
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
      templates:['Templates', 'Every design in the library, who made it and who can use it.'],
      users:    ['Users', 'The accounts templates can be shared with.'],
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
    if (ui.section === 'templates') requestAnimationFrame(paintThumbs);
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
      if (el.id === 'tplSearch') {
        ui.tpl.q = el.value;
        clearTimeout(window.__tplq);
        window.__tplq = setTimeout(() => {
          render();
          const box = $('#tplSearch');
          if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
        }, 220);
        return;
      }

      if (el.dataset.usersearch) { userResults(el.dataset.usersearch, el.value); return; }

      if (el.dataset.palHex !== undefined || el.dataset.palName !== undefined
          || el.dataset.palColor !== undefined) {
        const id = el.dataset.palHex || el.dataset.palName || el.dataset.palColor;
        const i = Number(el.dataset.i);
        const d = StudioConfig.getDraft();
        const pal = d.palettes.find(x => x.id === id);
        if (!pal || !pal.colors[i]) return;
        if (el.dataset.palName !== undefined) pal.colors[i].name = el.value;
        else {
          let v = el.value.trim();
          if (!v.startsWith('#')) v = '#' + v;
          if (!/^#[0-9a-f]{6}$/i.test(v)) return;      // wait for a complete code
          pal.colors[i].hex = v.toLowerCase();
        }
        StudioConfig.replaceDraft(d); refreshState();
        /* keep the paired colour/hex inputs in step without losing the caret */
        const row = el.closest('tr');
        if (el.dataset.palHex !== undefined) {
          const sw = row.querySelector('[data-pal-color]'); if (sw) sw.value = pal.colors[i].hex;
        } else if (el.dataset.palColor !== undefined) {
          const hx = row.querySelector('[data-pal-hex]'); if (hx) hx.value = pal.colors[i].hex;
        }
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
      if (el.dataset.tplfilter) { ui.tpl[el.dataset.tplfilter] = el.value; render(); return; }

      if (el.dataset.tplEnabled) {
        const d = StudioConfig.getDraft();
        d.templates = d.templates.map(t => t.id === el.dataset.tplEnabled
          ? { ...t, enabled: el.checked } : t);
        StudioConfig.replaceDraft(d); refreshState();
        toast(el.checked ? 'Template available to customers.' : 'Template hidden from customers.');
        return;
      }

      if (el.dataset.tplVis) {
        const d = StudioConfig.getDraft();
        d.templates = d.templates.map(t => t.id === el.dataset.tplVis
          ? { ...t, visibility: el.value } : t);
        StudioConfig.replaceDraft(d); render(); return;
      }

      if (el.dataset.tplUser) {
        const d = StudioConfig.getDraft();
        d.templates = d.templates.map(t => {
          if (t.id !== el.dataset.tplUser) return t;
          const set = new Set(t.sharedWith || []);
          el.checked ? set.add(el.value) : set.delete(el.value);
          return { ...t, sharedWith: [...set] };
        });
        StudioConfig.replaceDraft(d); refreshState(); return;
      }

      if (el.dataset.font && el.dataset.format) {
        const d = StudioConfig.getDraft();
        d.fonts = d.fonts.map(f => f.id === el.dataset.font
          ? { ...f, formats: { ...f.formats, [el.dataset.format]: el.checked } } : f);
        StudioConfig.replaceDraft(d); render();
      }
    });

    $('#content').addEventListener('click', e => {
      const t = e.target.closest('[data-theme],[data-palette],[data-font-toggle],[data-save-panel],' +
        '[data-layout-add],[data-layout-remove],[data-edit-product],[data-reset-product],#btnResetProduct,' +
        '[data-fav],[data-pal-remove],[data-palette-delete],[data-tpl-share],[data-tpl-share-done],' +
        '[data-tpl-duplicate],[data-tpl-delete],[data-user-current],[data-tplview],[data-tplfilter-clear],' +
        '[data-new-template],[data-tpl-edit],[data-tpl-adduser],[data-tpl-unshare]');
      if (!t) return;
      e.preventDefault();

      if (t.dataset.theme !== undefined) { set({ theme: t.dataset.theme }); render();
        toast(`Theme set to ${t.dataset.theme}.`); return; }

      if (t.dataset.palette !== undefined) {
        /* the button names its palette either way; whether it is already the
           applied one decides between applying and clearing the restriction */
        const wanted = t.dataset.applied ? null : t.dataset.palette;
        set({ activePaletteId: wanted }); render();
        toast(wanted ? 'Palette applied — customers now see only these colours.'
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

      if (t.dataset.tplview) { ui.tpl.view = t.dataset.tplview; render(); return; }

      if (t.hasAttribute('data-tplfilter-clear')) {
        ui.tpl = { q: '', product: 'all', origin: 'all', audience: 'all', state: 'all', view: ui.tpl.view };
        render(); return;
      }

      /* ---- create: choose a product, then design it in the studio ---- */
      if (t.dataset.newTemplate) {
        const url = studioUrl(`author=1&product=${encodeURIComponent(t.dataset.newTemplate)}`);
        window.open(url, 'printstudio-author');
        toast('The studio has opened. Design it, then press Save as template.');
        return;
      }

      if (t.dataset.tplEdit) {
        window.open(studioUrl(`author=1&tpl=${encodeURIComponent(t.dataset.tplEdit)}`), 'printstudio-author');
        toast('Opened for editing. Save when you are done.');
        return;
      }

      /* ---- sharing: add or remove one named user ---- */
      if (t.dataset.tplAdduser) {
        const d = StudioConfig.getDraft();
        d.templates = d.templates.map(x => x.id === t.dataset.tplAdduser
          ? { ...x, sharedWith: [...new Set([...(x.sharedWith || []), t.dataset.user])] } : x);
        StudioConfig.replaceDraft(d); render();
        const u = d.users.find(u => u.id === t.dataset.user);
        toast(`Shared with ${u ? u.name : 'user'}.`);
        return;
      }

      if (t.dataset.tplUnshare) {
        const d = StudioConfig.getDraft();
        d.templates = d.templates.map(x => x.id === t.dataset.tplUnshare
          ? { ...x, sharedWith: (x.sharedWith || []).filter(id => id !== t.dataset.user) } : x);
        StudioConfig.replaceDraft(d); render();
        return;
      }

      /* ---- favourites: star or unstar a hex code ---- */
      if (t.dataset.fav !== undefined) {
        const hex = t.dataset.fav.toLowerCase();
        const d = StudioConfig.getDraft();
        const favs = (d.favouriteColors || []).map(h => h.toLowerCase());
        d.favouriteColors = favs.includes(hex)
          ? favs.filter(h => h !== hex)
          : [...favs, hex];
        StudioConfig.replaceDraft(d); render();
        toast(favs.includes(hex) ? `${hex} removed from favourites.`
                                 : `${hex} starred — it now appears first in the studio.`);
        return;
      }

      if (t.dataset.palRemove) {
        const d = StudioConfig.getDraft();
        const pal = d.palettes.find(x => x.id === t.dataset.palRemove);
        pal.colors.splice(Number(t.dataset.i), 1);
        StudioConfig.replaceDraft(d); render(); toast('Colour removed.');
        return;
      }

      if (t.dataset.paletteDelete) {
        const d = StudioConfig.getDraft();
        d.palettes = d.palettes.filter(x => x.id !== t.dataset.paletteDelete);
        if (d.activePaletteId === t.dataset.paletteDelete) d.activePaletteId = null;
        StudioConfig.replaceDraft(d); render(); toast('Palette deleted.');
        return;
      }

      /* ---- template sharing ---- */
      if (t.dataset.tplShare) {
        ui.sharing = ui.sharing === t.dataset.tplShare ? null : t.dataset.tplShare;
        render(); return;
      }
      if (t.dataset.tplShareDone) { ui.sharing = null; render(); toast('Sharing saved.'); return; }

      if (t.dataset.tplDuplicate) {
        const d = StudioConfig.getDraft();
        const src = d.templates.find(x => x.id === t.dataset.tplDuplicate);
        d.templates = [...d.templates, { ...JSON.parse(JSON.stringify(src)),
          id: 'tpl-' + Math.random().toString(36).slice(2, 8),
          name: src.name + ' (copy)', source: 'admin', ownerUserId: null,
          visibility: 'all', sharedWith: [], createdAt: new Date().toISOString() }];
        StudioConfig.replaceDraft(d); render();
        toast(`Copied “${src.name}” into the shared library.`);
        return;
      }

      if (t.dataset.tplDelete) {
        const d = StudioConfig.getDraft();
        const gone = d.templates.find(x => x.id === t.dataset.tplDelete);
        if (!confirm(`Delete “${gone.name}”? Customers will no longer see it.`)) return;
        d.templates = d.templates.filter(x => x.id !== t.dataset.tplDelete);
        StudioConfig.replaceDraft(d); render(); toast('Template deleted.');
        return;
      }

      if (t.dataset.userCurrent) {
        const d = StudioConfig.getDraft();
        d.currentUserId = t.dataset.userCurrent;
        StudioConfig.replaceDraft(d); render();
        toast(`The studio now acts as ${(d.users.find(u => u.id === d.currentUserId) || {}).name}.`);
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

      if (form.id === 'favForm') {
        let v = String(fd.get('hex')).trim();
        if (!v.startsWith('#')) v = '#' + v;
        if (!/^#[0-9a-f]{6}$/i.test(v)) { toast('Enter a six-digit hex code, like #c0392b.', 'err'); return; }
        const d = StudioConfig.getDraft();
        const favs = (d.favouriteColors || []).map(h => h.toLowerCase());
        if (favs.includes(v.toLowerCase())) { toast('That colour is already a favourite.'); return; }
        d.favouriteColors = [...favs, v.toLowerCase()];
        StudioConfig.replaceDraft(d); render(); toast(`${v.toLowerCase()} starred.`);
        return;
      }

      if (form.dataset.addColor) {
        let v = String(fd.get('hex')).trim();
        if (!v.startsWith('#')) v = '#' + v;
        if (!/^#[0-9a-f]{6}$/i.test(v)) { toast('Enter a six-digit hex code, like #2f6b9a.', 'err'); return; }
        const d = StudioConfig.getDraft();
        const pal = d.palettes.find(x => x.id === form.dataset.addColor);
        pal.colors.push({ hex: v.toLowerCase(), name: fd.get('name') || v.toLowerCase() });
        StudioConfig.replaceDraft(d); render(); toast(`${v.toLowerCase()} added to ${pal.name}.`);
        return;
      }

      if (form.id === 'tplForm') {
        const d = StudioConfig.getDraft();
        const base = d.templates.find(t => t.id === fd.get('basedOn'));
        const users = fd.getAll('user');
        const visibility = fd.get('visibility');
        d.templates = [...d.templates, {
          id: 'tpl-' + Math.random().toString(36).slice(2, 8),
          name: fd.get('name'),
          type: (PRODUCTS.find(p => p.id === fd.get('productId')) || {}).name || 'Template',
          productId: fd.get('productId'),
          source: 'admin', ownerUserId: null,
          visibility: visibility === 'users' && !users.length ? 'all' : visibility,
          sharedWith: users,
          enabled: true, createdAt: new Date().toISOString(),
          document: JSON.parse(JSON.stringify(base ? base.document : { sides: [] }))
        }];
        StudioConfig.replaceDraft(d); render();
        toast(visibility === 'users' && users.length
          ? `“${fd.get('name')}” created and shared with ${users.length} user${users.length > 1 ? 's' : ''}.`
          : `“${fd.get('name')}” created for everyone.`);
        return;
      }

      if (form.id === 'userForm') {
        const d = StudioConfig.getDraft();
        d.users = [...d.users, { id: 'u-' + Math.random().toString(36).slice(2, 7),
          name: fd.get('name'), email: fd.get('email') || '', group: fd.get('group') }];
        StudioConfig.replaceDraft(d); render(); toast(`${fd.get('name')} added.`);
        return;
      }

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

    /* show the whole list the moment the search box is focused */
    $('#content').addEventListener('focusin', e => {
      if (e.target.dataset && e.target.dataset.usersearch)
        userResults(e.target.dataset.usersearch, e.target.value || '');
    });

    /* the studio posts back after Save as template */
    window.addEventListener('message', e => {
      if (e.data && e.data.__printstudioTemplateSaved) {
        render();
        toast('Template saved from the studio.');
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

    $('#btnOpenStudio').onclick = () => window.open(studioUrl(), 'printstudio');

    const frame = $('#previewFrame');
    if (frame && !frame.getAttribute('src')) frame.setAttribute('src', studioUrl('preview=1'));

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
