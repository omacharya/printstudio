/* =========================================================================
   PRINT STUDIO — shared configuration layer
   -------------------------------------------------------------------------
   One model, two surfaces.

     Admin Panel  ──writes──►  draft  ──publish──►  published  ──►  Studio

   The Studio only ever reads the PUBLISHED configuration. Pressing Publish in
   the admin broadcasts to every open Studio tab, which re-applies without a
   reload — that is the "instantly" requirement.

   Transport: BroadcastChannel where available, with a localStorage `storage`
   event fallback for older browsers and a direct postMessage path for the
   admin's embedded preview.
   ========================================================================= */

const StudioConfig = (() => {

  const DRAFT_KEY = 'printstudio.config.draft';
  const LIVE_KEY  = 'printstudio.config.published';
  const CHANNEL   = 'printstudio';

  /* =======================================================================
     1. SCHEMA
     Every field an owner can control, with its default and the metadata the
     admin needs to render it as a settings row.
     ======================================================================= */

  const DEFAULTS = {
    schemaVersion: 1,
    publishedAt: null,

    general: {
      allowAddText: true,
      allowUploadImage: true,
      allowClipart: true,
      allowShapes: true,
      allowBackgroundChange: true,
      allowLayers: true,
      allowDownloadProof: true,
      allowTemplates: true,
      safeMarginIn: 0.125,
      cutMarginIn: 0.125,
      safeMarginColor: '#0ea5e9',
      cutMarginColor: '#dc2626',
      showGuidesByDefault: true,
      showMockupByDefault: true,
      showRulersByDefault: true,
      fontSizeIntervals: [8, 10, 12, 14, 18, 24, 32, 48, 64, 96],
      defaultFontSize: 40,
      textAlignments: ['left', 'center', 'right']
    },

    canvas: {
      zoomMinPercent: 10,
      zoomMaxPercent: 600,
      zoomStepPercent: 20,
      defaultZoom: 'fit',
      showImageQualityCheck: true,
      showObjectCount: true,
      canvasBackground: '#edf1f5'
    },

    theme: 'default',

    topPanel: [
      { id: 'sides',  label: 'Side switcher', position: 'left',  order: 1, visible: true },
      { id: 'rulers', label: 'Rulers',        position: 'right', order: 2, visible: true },
      { id: 'guides', label: 'Cutting guides',position: 'right', order: 3, visible: true },
      { id: 'mockup', label: 'Product mockup',position: 'right', order: 4, visible: true },
      { id: 'clear',  label: 'Clear side',    position: 'right', order: 5, visible: true },
      { id: 'zoom',   label: 'Zoom controls', position: 'right', order: 6, visible: true }
    ],

    leftPanel: [
      { id: 'products',   label: 'Product',   order: 1, visible: true },
      { id: 'templates',  label: 'Designs',   order: 2, visible: true },
      { id: 'text',       label: 'Text',      order: 3, visible: true },
      { id: 'clipart',    label: 'Graphics',  order: 4, visible: true },
      { id: 'uploads',    label: 'My files',  order: 5, visible: true },
      { id: 'shapes',     label: 'Shapes',    order: 6, visible: true },
      { id: 'background', label: 'Colour',    order: 7, visible: true },
      { id: 'layers',     label: 'Layers',    order: 8, visible: true },
      { id: 'help',       label: 'Help',      order: 9, visible: true }
    ],

    activePaletteId: null,
    palettes: [
      { id: 'pal-brand', name: 'Brand colours', restrict: true, colors: [
        { hex: '#17324d', name: 'Navy' },  { hex: '#2f6b9a', name: 'Steel' },
        { hex: '#9ec5e0', name: 'Sky' },   { hex: '#f5b301', name: 'Amber' },
        { hex: '#c0392b', name: 'Red' },   { hex: '#15803d', name: 'Green' },
        { hex: '#ffffff', name: 'White' }, { hex: '#1f2937', name: 'Ink' }
      ]},
      { id: 'pal-mono', name: 'Monochrome', restrict: true, colors: [
        { hex: '#000000', name: 'Black' }, { hex: '#3f3f46', name: 'Graphite' },
        { hex: '#71717a', name: 'Grey' },  { hex: '#a1a1aa', name: 'Silver' },
        { hex: '#d4d4d8', name: 'Mist' },  { hex: '#ffffff', name: 'White' }
      ]}
    ],

    fonts: [
      { id: 'f-inter',   family: 'Inter',            css: 'Inter, Arial, sans-serif',
        formats: { web: true, print: false, mobile: true }, licence: '', published: false },
      { id: 'f-georgia', family: 'Georgia',          css: 'Georgia, serif',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true },
      { id: 'f-times',   family: 'Times New Roman',  css: '"Times New Roman", Times, serif',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true },
      { id: 'f-arial',   family: 'Arial',            css: 'Arial, Helvetica, sans-serif',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true },
      { id: 'f-verdana', family: 'Verdana',          css: 'Verdana, Geneva, sans-serif',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true },
      { id: 'f-trebuc',  family: 'Trebuchet MS',     css: '"Trebuchet MS", sans-serif',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true },
      { id: 'f-courier', family: 'Courier New',      css: '"Courier New", monospace',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true },
      { id: 'f-impact',  family: 'Impact',           css: 'Impact, sans-serif',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true },
      { id: 'f-palatino',family: 'Palatino',         css: '"Palatino Linotype", serif',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true },
      { id: 'f-garamond',family: 'Garamond',         css: 'Garamond, serif',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true },
      { id: 'f-brush',   family: 'Brush Script MT',  css: '"Brush Script MT", cursive',
        formats: { web: true, print: false, mobile: false }, licence: '', published: false },
      { id: 'f-tahoma',  family: 'Tahoma',           css: 'Tahoma, sans-serif',
        formats: { web: true, print: true, mobile: true }, licence: 'Licensed for embedding', published: true }
    ],

    /* colours the shop has starred. Surfaced first and marked in the studio. */
    favouriteColors: ['#17324d', '#f5b301'],

    labels: {},
    layouts: [],
    perProduct: {},

    /* ---------------------------------------------------------------- users
       Demo accounts. A template can be shared with everyone, with named
       users, or kept private to whoever made it.                            */
    users: [
      { id: 'u-priya',  name: 'Priya Shah',      email: 'priya@example.com',      group: 'Retail' },
      { id: 'u-north',  name: 'Northstar Cafe',  email: 'hello@northstar.test',   group: 'Trade' },
      { id: 'u-arjun',  name: 'Arjun Rao',       email: 'arjun@example.test',     group: 'Retail' },
      { id: 'u-vertex', name: 'Vertex Legal',    email: 'ops@vertexlegal.test',   group: 'Corporate' }
    ],
    currentUserId: 'u-priya',

    /* ------------------------------------------------------------ templates
       Seeded from the built-in library, then fully manageable from the admin.
         source     system | admin | user
         visibility all | users | private
     */
    templates: seedTemplates()
  };

  /** Build the starting template library from the catalogue in data.js. */
  function seedTemplates() {
    if (typeof TEMPLATES === 'undefined') return [];
    return TEMPLATES.map(t => ({
      id: t.id,
      name: t.name,
      type: t.tag,
      productId: t.product,
      source: 'system',
      ownerUserId: null,
      visibility: 'all',
      sharedWith: [],
      enabled: true,
      createdAt: '2026-09-01T09:00:00.000Z',
      document: { sides: t.sides }
    }));
  }

  /* --------------------------------------------------------- settings meta
     Drives the admin's settings tables, so the UI never hard-codes a row.   */
  const SETTINGS = {
    general: [
      { key: 'allowAddText',        type: 'bool',  name: 'Add new text button',
        desc: 'Lets the customer place and edit text.' },
      { key: 'allowUploadImage',    type: 'bool',  name: 'Upload new image button',
        desc: 'Lets the customer upload a logo or photo.' },
      { key: 'allowClipart',        type: 'bool',  name: 'Graphics library',
        desc: 'The built-in vector graphics.' },
      { key: 'allowShapes',         type: 'bool',  name: 'Shapes',
        desc: 'Boxes, circles and dividing lines.' },
      { key: 'allowBackgroundChange', type: 'bool', name: 'Background colour',
        desc: 'Background and garment colour selection.' },
      { key: 'allowLayers',         type: 'bool',  name: 'Layers panel',
        desc: 'Reorder, hide and lock items.' },
      { key: 'allowTemplates',      type: 'bool',  name: 'Ready-made designs',
        desc: 'The template picker.' },
      { key: 'allowDownloadProof',  type: 'bool',  name: 'Download proof',
        desc: 'Watermarked proof download.' },
      { key: 'safeMarginIn',        type: 'number', step: 0.005, unit: 'in', name: 'Safe margin',
        desc: 'Keep readable content inside this line.' },
      { key: 'cutMarginIn',         type: 'number', step: 0.005, unit: 'in', name: 'Cut margin (bleed)',
        desc: 'Background colour must run out to this line.' },
      { key: 'safeMarginColor',     type: 'color', name: 'Safe margin colour',
        desc: 'Colour of the safe-area guide on the canvas.' },
      { key: 'cutMarginColor',      type: 'color', name: 'Cut margin colour',
        desc: 'Colour of the bleed guide on the canvas.' },
      { key: 'showGuidesByDefault', type: 'bool',  name: 'Show guides by default',
        desc: 'Guides are on when the studio opens.' },
      { key: 'showRulersByDefault', type: 'bool',  name: 'Show rulers by default',
        desc: 'Rulers are on when the studio opens.' },
      { key: 'showMockupByDefault', type: 'bool',  name: 'Show product mockup by default',
        desc: 'Garment, mug and banner mockups.' },
      { key: 'defaultFontSize',     type: 'number', step: 1, unit: 'pt', name: 'Default font size',
        desc: 'Size applied to newly added text.' },
      { key: 'fontSizeIntervals',   type: 'list',  name: 'Font size interval',
        desc: 'The sizes offered in the size stepper.' },
      { key: 'textAlignments',      type: 'list',  name: 'Text alignment',
        desc: 'Alignment options offered to the customer.' }
    ],
    canvas: [
      { key: 'zoomMinPercent',  type: 'number', step: 1, unit: '%', name: 'Zoom out limit',
        desc: 'Smallest zoom the customer can reach.' },
      { key: 'zoomMaxPercent',  type: 'number', step: 10, unit: '%', name: 'Zoom in limit',
        desc: 'Largest zoom the customer can reach.' },
      { key: 'zoomStepPercent', type: 'number', step: 1, unit: '%', name: 'Zoom interval',
        desc: 'How much each zoom press moves.' },
      { key: 'defaultZoom',     type: 'select', options: ['fit', '50', '100', '150'], name: 'Default zoom',
        desc: 'Zoom level when the studio opens. "fit" shows the whole product.' },
      { key: 'showImageQualityCheck', type: 'bool', name: 'Image quality check',
        desc: 'The live DPI badge that warns on low-resolution artwork.' },
      { key: 'showObjectCount', type: 'bool', name: 'Object count',
        desc: 'Shows how many items are on the current side.' },
      { key: 'canvasBackground', type: 'color', name: 'Canvas surround colour',
        desc: 'The area around the product.' }
    ]
  };

  const LABEL_CATALOGUE = [
    { id: 'tool.products',   context: 'Left panel', def: 'Product' },
    { id: 'tool.templates',  context: 'Left panel', def: 'Designs' },
    { id: 'tool.text',       context: 'Left panel', def: 'Text' },
    { id: 'tool.clipart',    context: 'Left panel', def: 'Graphics' },
    { id: 'tool.uploads',    context: 'Left panel', def: 'My files' },
    { id: 'tool.shapes',     context: 'Left panel', def: 'Shapes' },
    { id: 'tool.background', context: 'Left panel', def: 'Colour' },
    { id: 'tool.layers',     context: 'Left panel', def: 'Layers' },
    { id: 'tool.help',       context: 'Left panel', def: 'Help' },
    { id: 'top.zoomIn',      context: 'Top panel',  def: 'Zoom in' },
    { id: 'top.zoomOut',     context: 'Top panel',  def: 'Zoom out' },
    { id: 'top.fit',         context: 'Top panel',  def: 'Fit the whole product on screen' },
    { id: 'top.guides',      context: 'Top panel',  def: 'Show or hide the cutting guides' },
    { id: 'top.rulers',      context: 'Top panel',  def: 'Show or hide the rulers' },
    { id: 'top.mockup',      context: 'Top panel',  def: 'Show or hide the product mockup' },
    { id: 'top.clear',       context: 'Top panel',  def: 'Clear this side' },
    { id: 'action.preview',  context: 'Header',     def: 'Check my design' },
    { id: 'action.save',     context: 'Header',     def: 'Save' },
    { id: 'action.load',     context: 'Header',     def: 'Open' },
    { id: 'guide.bleed',     context: 'Canvas',     def: 'Bleed' },
    { id: 'guide.safe',      context: 'Canvas',     def: 'Safe zone' }
  ];

  const THEMES = [
    { id: 'default', name: 'Default', note: 'Light navy and steel' },
    { id: 'dark',    name: 'Dark',    note: 'Dark chrome, for photo work' },
    { id: 'basic',   name: 'Basic',   note: 'High contrast, minimal colour' }
  ];

  /* =======================================================================
     2. STORE
     ======================================================================= */

  const clone = v => JSON.parse(JSON.stringify(v));
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);

  function merge(base, patch) {
    if (!isObj(patch)) return patch === undefined ? base : clone(patch);
    const out = isObj(base) ? clone(base) : {};
    for (const [k, v] of Object.entries(patch)) {
      out[k] = isObj(v) && isObj(out[k]) ? merge(out[k], v) : clone(v);
    }
    return out;
  }

  /* ---------------------------------------------------------------- backend
     Reads stay synchronous because the whole UI depends on that. A backend
     therefore hydrates an in-memory cache once, serves every read from it, and
     persists writes in the background.

       browser  → localStorage (standalone)
       WordPress→ REST, via setBackend() from the plugin bootstrap
     ------------------------------------------------------------------------ */
  const cache = { [DRAFT_KEY]: null, [LIVE_KEY]: null };

  const localBackend = {
    name: 'local',
    read(key) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      } catch { return null; }
    },
    write(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
    },
    hydrate() {
      cache[DRAFT_KEY] = this.read(DRAFT_KEY);
      cache[LIVE_KEY] = this.read(LIVE_KEY);
      return Promise.resolve();
    }
  };

  let backend = localBackend;

  /** Swap the persistence layer. The plugin calls this before anything renders. */
  function setBackend(impl) {
    backend = Object.assign({ name: 'custom' }, impl);
    return backend.hydrate ? backend.hydrate() : Promise.resolve();
  }

  const hydrate = () => backend.hydrate ? backend.hydrate() : Promise.resolve();

  /** Seed the cache from whatever the backend gave us. */
  function primeCache(draft, published) {
    if (draft !== undefined) cache[DRAFT_KEY] = draft;
    if (published !== undefined) cache[LIVE_KEY] = published;
  }

  function readKey(key) {
    if (cache[key] === null || cache[key] === undefined) {
      const raw = backend.read ? backend.read(key) : null;
      cache[key] = raw || null;
    }
    return cache[key] ? merge(DEFAULTS, cache[key]) : null;
  }

  function writeKey(key, value) {
    cache[key] = value;
    try { backend.write(key, value); } catch (e) { console.warn('persist failed', e); }
    return true;
  }

  /** The working copy the admin edits. */
  const getDraft = () => readKey(DRAFT_KEY) || clone(DEFAULTS);

  /** What the Studio actually shows. Falls back to defaults before first publish. */
  const getPublished = () => readKey(LIVE_KEY) || clone(DEFAULTS);

  function saveDraft(patch) {
    const next = merge(getDraft(), patch);
    writeKey(DRAFT_KEY, next);
    broadcast({ type: 'draft', config: next });
    return next;
  }

  function replaceDraft(next) {
    writeKey(DRAFT_KEY, next);
    broadcast({ type: 'draft', config: next });
    return next;
  }

  function saveProduct(productId, patch) {
    return saveDraft({ perProduct: { [productId]: patch } });
  }

  function clearProduct(productId) {
    const d = getDraft();
    const per = clone(d.perProduct || {});
    delete per[productId];
    d.perProduct = per;
    return replaceDraft(d);
  }

  function discardDraft() {
    const live = getPublished();
    return replaceDraft(clone(live));
  }

  const isDirty = () => JSON.stringify(getDraft()) !== JSON.stringify(getPublished());

  /* =======================================================================
     3. RESOLUTION — product settings override store settings
     ======================================================================= */

  function resolve(config, productId) {
    const override = productId && config.perProduct ? config.perProduct[productId] : null;
    const out = override ? merge(config, override) : clone(config);
    out._productId = productId || null;
    out._overridden = override ? Object.keys(override) : [];
    return out;
  }

  const resolveDraft     = productId => resolve(getDraft(), productId);
  const resolvePublished = productId => resolve(getPublished(), productId);

  /* =======================================================================
     4. PUBLISH
     ======================================================================= */

  function validate(config) {
    const problems = [];
    for (const f of config.fonts) {
      if (!f.published) continue;
      const missing = Object.entries(f.formats).filter(([, v]) => !v).map(([k]) => k);
      if (missing.length) problems.push({ level: 'error', section: 'fonts',
        message: `“${f.family}” is published but has no ${missing.join(' or ')} file. ` +
                 `It will fall back to another font on those devices.` });
      if (!f.licence.trim()) problems.push({ level: 'error', section: 'fonts',
        message: `“${f.family}” has no licence recorded. The print shop carries that liability.` });
    }
    if (!config.fonts.some(f => f.published)) problems.push({ level: 'error', section: 'fonts',
      message: 'No font is published — customers could not add readable text.' });

    const pal = config.palettes.find(p => p.id === config.activePaletteId);
    if (pal && !pal.colors.length) problems.push({ level: 'error', section: 'palettes',
      message: `Palette “${pal.name}” has no colours in it.` });

    if (!config.leftPanel.some(t => t.visible)) problems.push({ level: 'error', section: 'panels',
      message: 'Every left-panel tool is hidden — the studio would be unusable.' });

    if (config.general.cutMarginIn < config.general.safeMarginIn)
      problems.push({ level: 'warn', section: 'general',
        message: 'The cut margin is smaller than the safe margin, which is unusual for print.' });

    if (config.canvas.zoomMinPercent >= config.canvas.zoomMaxPercent)
      problems.push({ level: 'error', section: 'canvas',
        message: 'The zoom-out limit must be smaller than the zoom-in limit.' });

    return problems;
  }

  function publish() {
    const draft = getDraft();
    const problems = validate(draft);
    if (problems.some(p => p.level === 'error')) return { ok: false, problems };
    draft.publishedAt = new Date().toISOString();
    writeKey(DRAFT_KEY, draft);
    writeKey(LIVE_KEY, draft);
    broadcast({ type: 'published', config: draft });
    return { ok: true, problems, publishedAt: draft.publishedAt };
  }

  /* =======================================================================
     5. LIVE TRANSPORT
     ======================================================================= */

  /* things the studio asks us to re-run whenever configuration is applied */
  const rebuilders = [];
  const registerRebuild = fn => { if (typeof fn === 'function') rebuilders.push(fn); };

  let channel = null;
  try { channel = new BroadcastChannel(CHANNEL); } catch { channel = null; }

  const listeners = new Set();

  function broadcast(msg) {
    const payload = { ...msg, at: Date.now() };
    if (channel) { try { channel.postMessage(payload); } catch {} }
    /* the admin's embedded preview lives in an iframe on the same page */
    document.querySelectorAll('iframe[data-studio-preview]').forEach(f => {
      try { f.contentWindow.postMessage({ __printstudio: payload }, '*'); } catch {}
    });
    listeners.forEach(fn => { try { fn(payload); } catch {} });
  }

  function subscribe(fn) {
    listeners.add(fn);
    if (channel) channel.addEventListener('message', e => fn(e.data));
    /* fallback for browsers without BroadcastChannel: fires in OTHER tabs */
    window.addEventListener('storage', e => {
      if (e.key === LIVE_KEY) fn({ type: 'published', config: getPublished() });
      if (e.key === DRAFT_KEY) fn({ type: 'draft', config: getDraft() });
    });
    /* the preview iframe receives its parent's messages */
    window.addEventListener('message', e => {
      if (e.data && e.data.__printstudio) fn(e.data.__printstudio);
    });
    return () => listeners.delete(fn);
  }

  /* =======================================================================
     6. APPLY — push a resolved configuration into the live Studio DOM
     ======================================================================= */

  const labelFor = (cfg, id, fallback) =>
    (cfg.labels && cfg.labels[id] && cfg.labels[id].label) || fallback;

  /* ------------------------------------------------------ template access
     Who may see a template:
       all      → everyone
       users    → only the named accounts
       private  → only its owner
     Disabled templates are hidden from customers but stay in the admin.     */
  function canSee(t, userId) {
    if (!t.enabled) return false;
    if (t.visibility === 'all') return true;
    if (t.visibility === 'users') return (t.sharedWith || []).includes(userId);
    if (t.visibility === 'private') return t.ownerUserId === userId;
    return false;
  }

  const templatesFor = (cfg, userId, productId) =>
    (cfg.templates || []).filter(t =>
      canSee(t, userId) && (!productId || t.productId === productId));

  /** Shape a stored template back into what the designer's engine expects. */
  const toEngineTemplate = t => ({
    id: t.id, product: t.productId, name: t.name, tag: t.type,
    sides: (t.document && t.document.sides) || []
  });

  function apply(cfg) {
    if (!cfg || !document.querySelector('#app')) return;
    const shell = document.querySelector('#app');
    shell.dataset.studioTheme = cfg.theme || 'default';

    /* guide colours + canvas surround, read by the renderer and the stylesheet */
    window.STUDIO_GUIDES = { bleed: cfg.general.cutMarginColor, safe: cfg.general.safeMarginColor };
    shell.style.setProperty('--stage-bg', cfg.canvas.canvasBackground);

    /* left panel: capability gate, visibility, order and wording */
    const gate = {
      text: cfg.general.allowAddText,
      uploads: cfg.general.allowUploadImage,
      clipart: cfg.general.allowClipart,
      shapes: cfg.general.allowShapes,
      background: cfg.general.allowBackgroundChange,
      layers: cfg.general.allowLayers,
      templates: cfg.general.allowTemplates
    };
    [...cfg.leftPanel].sort((a, b) => a.order - b.order).forEach((tool, i) => {
      const btn = document.querySelector(`.rail-btn[data-tab="${tool.id}"]`);
      if (!btn) return;
      const on = tool.visible && gate[tool.id] !== false;
      btn.hidden = !on;
      btn.style.order = i;
      const text = labelFor(cfg, `tool.${tool.id}`, tool.label);
      const node = [...btn.childNodes].reverse().find(n => n.nodeType === 3 && n.textContent.trim());
      if (node) node.textContent = text;
      btn.title = text;
    });

    /* top panel */
    const top = { rulers: '#btnRulers', guides: '#btnGuides', mockup: '#btnMockup',
                  clear: '#btnClear', zoom: '.zoom', sides: '#sideTabs' };
    cfg.topPanel.forEach(item => {
      const el = document.querySelector(top[item.id]);
      if (el) el.hidden = !item.visible;
    });
    const tip = (sel, id, def) => { const e = document.querySelector(sel); if (e) e.title = labelFor(cfg, id, def); };
    tip('#btnZoomIn', 'top.zoomIn', 'Zoom in');
    tip('#btnZoomOut', 'top.zoomOut', 'Zoom out');
    tip('#btnZoomFit', 'top.fit', 'Fit the whole product on screen');
    tip('#btnGuides', 'top.guides', 'Show or hide the cutting guides');
    tip('#btnRulers', 'top.rulers', 'Show or hide the rulers');
    tip('#btnMockup', 'top.mockup', 'Show or hide the product mockup');
    tip('#btnClear', 'top.clear', 'Clear this side');

    /* header actions */
    const relabel = (sel, id, def) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const v = labelFor(cfg, id, def);
      const n = [...el.childNodes].reverse().find(x => x.nodeType === 3 && x.textContent.trim());
      if (n) n.textContent = v; else el.textContent = v;
      el.title = v;
    };
    relabel('#btnPreview', 'action.preview', 'Check my design');
    relabel('#btnSave', 'action.save', 'Save');
    relabel('#btnLoad', 'action.load', 'Open');
    const pv = document.querySelector('#btnPreview');
    if (pv) pv.hidden = !cfg.general.allowDownloadProof;

    /* legend wording */
    const legend = document.querySelectorAll('.legend span');
    if (legend[0]) legend[0].childNodes[1] &&
      (legend[0].childNodes[1].textContent = ' ' + labelFor(cfg, 'guide.bleed', 'Bleed') + ' ');
    if (legend[1]) legend[1].childNodes[1] &&
      (legend[1].childNodes[1].textContent = ' ' + labelFor(cfg, 'guide.safe', 'Safe zone') + ' ');

    /* colour palette restriction, with favourites lifted to the front */
    if (typeof SWATCHES !== 'undefined') {
      if (!window.__SWATCHES_ALL) window.__SWATCHES_ALL = [...SWATCHES];
      const pal = cfg.palettes.find(p => p.id === cfg.activePaletteId);
      const base = pal && pal.restrict ? pal.colors.map(c => c.hex) : window.__SWATCHES_ALL;
      const favs = (cfg.favouriteColors || []).map(h => h.toLowerCase());
      const inSet = h => base.some(b => b.toLowerCase() === h);
      const ordered = [
        ...favs.filter(inSet),                                    // favourites first
        ...base.filter(h => !favs.includes(h.toLowerCase()))
      ];
      SWATCHES.length = 0;
      SWATCHES.push(...ordered);
    }
    window.STUDIO_FAVOURITES = (cfg.favouriteColors || []).map(h => h.toLowerCase());

    /* templates this customer may use */
    if (typeof TEMPLATES !== 'undefined') {
      const mine = templatesFor(cfg, cfg.currentUserId, null).map(toEngineTemplate);
      TEMPLATES.length = 0;
      TEMPLATES.push(...mine);
    }

    /* published fonts only */
    if (typeof FONTS !== 'undefined') {
      const live = cfg.fonts.filter(f => f.published);
      if (live.length) { FONTS.length = 0; FONTS.push(...live.map(f => ({ name: f.family, css: f.css }))); }
    }

    /* numbers the studio reads at runtime */
    window.STUDIO_LIMITS = {
      zoomMin: cfg.canvas.zoomMinPercent / 100,
      zoomMax: cfg.canvas.zoomMaxPercent / 100,
      zoomStep: 1 + cfg.canvas.zoomStepPercent / 100,
      fontSizes: cfg.general.fontSizeIntervals,
      defaultFontSize: cfg.general.defaultFontSize,
      alignments: cfg.general.textAlignments,
      showDpi: cfg.canvas.showImageQualityCheck,
      showObjectCount: cfg.canvas.showObjectCount
    };

    /* margins feed the product spec used by the canvas */
    window.STUDIO_MARGINS = { safe: cfg.general.safeMarginIn, bleed: cfg.general.cutMarginIn };

    /* rebuild the parts of the studio that read the above. A registry rather
       than window[name] lookups, so the code works both as separate script
       tags and bundled inside a single closure (as the WordPress plugin does). */
    rebuilders.forEach(fn => { try { fn(); } catch (e) { console.warn('rebuild', e); } });

    window.__STUDIO_CONFIG = cfg;
    document.dispatchEvent(new CustomEvent('studioconfig', { detail: cfg }));
    return cfg;
  }

  return {
    DEFAULTS, SETTINGS, LABEL_CATALOGUE, THEMES,
    getDraft, getPublished, saveDraft, replaceDraft, saveProduct, clearProduct,
    discardDraft, isDirty, resolve, resolveDraft, resolvePublished,
    validate, publish, subscribe, broadcast, apply, labelFor, merge, registerRebuild,
    setBackend, hydrate, primeCache, get backendName() { return backend.name; },
    canSee, templatesFor, toEngineTemplate, seedTemplates,
    KEYS: { DRAFT_KEY, LIVE_KEY }
  };
})();

if (typeof window !== 'undefined') window.StudioConfig = StudioConfig;
