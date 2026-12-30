/* =========================================================================
   APP — NaviBuTech Print Studio
   UI wiring: contextual toolbar, panels, rulers, in-place text editing,
   pricing, preflight and persistence.
   ========================================================================= */

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

const State = {
  doc: null,
  sel: null,
  zoom: 1,
  fit: true,
  guides: true,
  mockup: true,
  rulers: true,
  panelOpen: true,
  tab: 'templates',
  uploads: [],
  undo: [],
  redo: [],
  snapLines: [],
  drag: null,
  editing: null,      // object currently being typed into
  pointer: null       // last pointer position, for the ruler markers
};

const app     = $('#app');
const canvas  = $('#stageCanvas');
const ctx     = canvas.getContext('2d');
const stageEl = $('#stage');
const editor  = $('#inlineEditor');
const editRing= $('#editRing');
const DPR = Math.min(window.devicePixelRatio || 1, 2);

/* ====================================================================== */
/*  HISTORY                                                               */
/* ====================================================================== */

function pushHistory() {
  State.undo.push(State.doc.snapshot());
  if (State.undo.length > 60) State.undo.shift();
  State.redo.length = 0;
  syncHistoryButtons();
}
function undo() {
  if (!State.undo.length) return;
  endInlineEdit(true);
  State.redo.push(State.doc.snapshot());
  State.doc.restore(State.undo.pop());
  State.sel = null;
  syncHistoryButtons(); fullRefresh();
}
function redo() {
  if (!State.redo.length) return;
  endInlineEdit(true);
  State.undo.push(State.doc.snapshot());
  State.doc.restore(State.redo.pop());
  State.sel = null;
  syncHistoryButtons(); fullRefresh();
}
function syncHistoryButtons() {
  $('#btnUndo').disabled = !State.undo.length;
  $('#btnRedo').disabled = !State.redo.length;
}

/* ====================================================================== */
/*  CANVAS + RULERS                                                       */
/* ====================================================================== */

function fitZoom() {
  const pad = 70;
  const aw = stageEl.clientWidth - pad, ah = stageEl.clientHeight - pad;
  const d = State.doc;
  const lim = window.STUDIO_LIMITS || {};
  return clamp(Math.min(aw / d.canvasW, ah / d.canvasH),
               lim.zoomMin || 0.02, lim.zoomMax || 6);
}

function setZoom(z, fit = false) {
  const lim = window.STUDIO_LIMITS || {};
  State.fit = fit;
  State.zoom = clamp(z, lim.zoomMin || 0.02, lim.zoomMax || 6);
  $('#zoomVal').textContent = Math.round(State.zoom * 100) + '%';
  render();
}

function render() {
  const d = State.doc;
  const cw = d.canvasW * State.zoom, ch = d.canvasH * State.zoom;
  canvas.style.width = cw + 'px';
  canvas.style.height = ch + 'px';
  if (canvas.width !== Math.round(cw * DPR) || canvas.height !== Math.round(ch * DPR)) {
    canvas.width = Math.round(cw * DPR);
    canvas.height = Math.round(ch * DPR);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  Renderer.draw(ctx, d, {
    scale: State.zoom * DPR,
    guides: State.guides,
    mockup: State.mockup,
    selection: State.editing ? null : State.sel,
    hideId: State.editing ? State.editing.id : null,
    snapLines: State.snapLines,
    onImageLoad: () => render()
  });
  drawRulers();
  if (State.editing) positionEditor();
}

/* ---------------------------------------------------------- ruler drawing */
function niceStep(zoom) {
  /* pick an inch step so major ticks sit at least ~58 screen px apart */
  for (const s of [0.125, 0.25, 0.5, 1, 2, 5, 10, 20, 50]) {
    if (s * PPI * zoom >= 58) return s;
  }
  return 100;
}

function drawRulers() {
  if (!State.rulers) return;
  const rh = $('#rulerH'), rv = $('#rulerV');
  const d = State.doc, z = State.zoom;
  const cRect = canvas.getBoundingClientRect();
  const hRect = rh.getBoundingClientRect();
  const vRect = rv.getBoundingClientRect();
  if (!hRect.width || !vRect.height) return;

  /* screen position of design origin (top-left of the print area) */
  const originX = cRect.left + d.pad.l * z - hRect.left;
  const originY = cRect.top  + d.pad.t * z - vRect.top;

  const step = niceStep(z);
  const stepPx = step * PPI * z;
  const label = v => (Math.round(v * 1000) / 1000).toString();

  /* ---- horizontal ---- */
  sizeRuler(rh, hRect.width, 24);
  const hc = rh.getContext('2d');
  hc.setTransform(DPR, 0, 0, DPR, 0, 0);
  hc.clearRect(0, 0, hRect.width, 24);
  hc.fillStyle = '#fff'; hc.fillRect(0, 0, hRect.width, 24);

  /* shade the area that is actually the product */
  hc.fillStyle = '#eef4f9';
  hc.fillRect(originX, 0, d.printW * z, 24);

  hc.strokeStyle = '#c3ccd6'; hc.fillStyle = '#8b95a3';
  hc.font = '9px Inter, Arial, sans-serif';
  hc.textAlign = 'left'; hc.textBaseline = 'top';
  hc.lineWidth = 1;

  let i = Math.floor((0 - originX) / stepPx) - 1;
  for (; ; i++) {
    const x = Math.round(originX + i * stepPx) + 0.5;
    if (x > hRect.width + stepPx) break;
    if (x < -stepPx) continue;
    hc.beginPath(); hc.moveTo(x, 15); hc.lineTo(x, 23); hc.stroke();
    hc.fillText(label(i * step), x + 3, 3);
    const hx = Math.round(x + stepPx / 2) + 0.5;
    hc.beginPath(); hc.moveTo(hx, 19); hc.lineTo(hx, 23); hc.stroke();
  }
  drawRulerMarker(hc, 'x', originX, z, hRect.width, 24);
  edgeLine(hc, hRect.width, 24, 'h');

  /* ---- vertical ---- */
  sizeRuler(rv, 24, vRect.height);
  const vc = rv.getContext('2d');
  vc.setTransform(DPR, 0, 0, DPR, 0, 0);
  vc.clearRect(0, 0, 24, vRect.height);
  vc.fillStyle = '#fff'; vc.fillRect(0, 0, 24, vRect.height);
  vc.fillStyle = '#eef4f9';
  vc.fillRect(0, originY, 24, d.printH * z);

  vc.strokeStyle = '#c3ccd6'; vc.fillStyle = '#8b95a3';
  vc.font = '9px Inter, Arial, sans-serif';
  vc.textBaseline = 'top';

  let j = Math.floor((0 - originY) / stepPx) - 1;
  for (; ; j++) {
    const y = Math.round(originY + j * stepPx) + 0.5;
    if (y > vRect.height + stepPx) break;
    if (y < -stepPx) continue;
    vc.beginPath(); vc.moveTo(15, y); vc.lineTo(23, y); vc.stroke();
    vc.save();
    vc.translate(3, y + 3); vc.rotate(-Math.PI / 2); vc.textAlign = 'right';
    vc.fillText(label(j * step), 0, 0);
    vc.restore();
    const hy = Math.round(y + stepPx / 2) + 0.5;
    vc.beginPath(); vc.moveTo(19, hy); vc.lineTo(23, hy); vc.stroke();
  }
  drawRulerMarker(vc, 'y', originY, z, 24, vRect.height);
  edgeLine(vc, 24, vRect.height, 'v');
}

function sizeRuler(el, w, h) {
  const W = Math.round(w * DPR), H = Math.round(h * DPR);
  if (el.width !== W || el.height !== H) { el.width = W; el.height = H; }
}
function edgeLine(c, w, h, dir) {
  c.strokeStyle = '#d7dee5'; c.lineWidth = 1;
  c.beginPath();
  if (dir === 'h') { c.moveTo(0, 23.5); c.lineTo(w, 23.5); }
  else { c.moveTo(23.5, 0); c.lineTo(23.5, h); }
  c.stroke();
}
/* red line following the cursor / selection edge */
function drawRulerMarker(c, axis, origin, z, w, h) {
  const p = State.pointer;
  if (!p) return;
  const v = origin + (axis === 'x' ? p.x : p.y) * z;
  c.strokeStyle = '#c0392b'; c.lineWidth = 1;
  c.beginPath();
  if (axis === 'x') { c.moveTo(v + .5, 0); c.lineTo(v + .5, h); }
  else { c.moveTo(0, v + .5); c.lineTo(w, v + .5); }
  c.stroke();
}

/* ---------------------------------------------------------- full refresh */
function fullRefresh() {
  if (State.fit) setZoom(fitZoom(), true); else render();
  buildSideTabs();
  buildLayers();
  buildCtxBar();
  syncTextPane();
  updatePrice();
  updatePreflight();
  $('#jobProduct').textContent = State.doc.product.name;
  $('#jobSize').textContent = `${sizeLabel(State.doc.product)} · ${State.doc.stock}`;
}

const trimNum = n => (Math.round(n * 100) / 100).toString();
const sizeLabel = p => `${trimNum(p.w)} × ${trimNum(p.h)} in`;

/* ====================================================================== */
/*  POINTER INTERACTION                                                   */
/* ====================================================================== */

function pointerPos(e) {
  const r = canvas.getBoundingClientRect();
  const pad = State.doc.pad;
  return {
    x: (e.clientX - r.left) / State.zoom - pad.l,
    y: (e.clientY - r.top) / State.zoom - pad.t
  };
}

canvas.addEventListener('pointerdown', e => {
  const p = pointerPos(e);
  const d = State.doc;

  /* a click outside the text being edited commits the edit */
  if (State.editing) {
    const still = hitObject(d, p.x, p.y);
    if (still !== State.editing) endInlineEdit();
    else return;
  }

  canvas.setPointerCapture(e.pointerId);

  const cur = State.sel && d.find(State.sel);
  if (cur) {
    const h = hitHandle(cur, p.x, p.y, State.zoom);
    if (h === 'rot') {
      pushHistory();
      State.drag = { mode: 'rot', o: cur, cx: cur.x + cur.w / 2, cy: cur.y + cur.h / 2 };
      return;
    }
    if (h) {
      pushHistory();
      const anchorLocal = { nw: [cur.w, cur.h], ne: [0, cur.h], se: [0, 0], sw: [cur.w, 0] }[h];
      State.drag = {
        mode: 'resize', h, o: cur,
        anchor: toWorld(cur, anchorLocal[0], anchorLocal[1]),
        startW: cur.w, startH: cur.h, startSize: cur.size
      };
      return;
    }
  }

  const hit = hitObject(d, p.x, p.y);
  if (hit) {
    if (State.sel !== hit.id) { State.sel = hit.id; buildCtxBar(); buildLayers(); syncTextPane(); }
    if (!hit.locked) {
      pushHistory();
      State.drag = { mode: 'move', o: hit, start: p, ox: hit.x, oy: hit.y };
    }
    render();
  } else if (State.sel) {
    State.sel = null; buildCtxBar(); buildLayers(); syncTextPane(); render();
  }
});

canvas.addEventListener('pointermove', e => {
  const p = pointerPos(e);
  State.pointer = p;
  const drg = State.drag;

  if (!drg) { updateCursor(p); drawRulers(); return; }
  const o = drg.o;

  if (drg.mode === 'move') {
    o.x = drg.ox + (p.x - drg.start.x);
    o.y = drg.oy + (p.y - drg.start.y);
    applySnap(o, e.shiftKey);
  } else if (drg.mode === 'rot') {
    let a = deg(Math.atan2(p.y - drg.cy, p.x - drg.cx)) + 90;
    if (e.shiftKey) a = Math.round(a / 15) * 15;
    o.rot = Math.round(a * 10) / 10;
  } else if (drg.mode === 'resize') {
    resizeTo(o, drg, p, e.shiftKey);
  }
  render();
});

['pointerup', 'pointercancel'].forEach(ev => canvas.addEventListener(ev, () => {
  if (State.drag) {
    State.drag = null;
    State.snapLines = [];
    render(); buildCtxBar(); updatePreflight(); updatePrice();
  }
}));

canvas.addEventListener('dblclick', e => {
  const p = pointerPos(e);
  const hit = hitObject(State.doc, p.x, p.y);
  if (hit && hit.type === 'text' && !hit.locked) {
    State.sel = hit.id;
    startInlineEdit(hit);
  }
});

stageEl.addEventListener('scroll', () => { drawRulers(); if (State.editing) positionEditor(); });

function updateCursor(p) {
  const o = State.sel && State.doc.find(State.sel);
  if (o) {
    const h = hitHandle(o, p.x, p.y, State.zoom);
    if (h === 'rot') { canvas.style.cursor = 'grab'; return; }
    if (h) { canvas.style.cursor = (h === 'nw' || h === 'se') ? 'nwse-resize' : 'nesw-resize'; return; }
  }
  const hit = hitObject(State.doc, p.x, p.y);
  canvas.style.cursor = hit ? (hit.type === 'text' ? 'text' : 'move') : 'default';
}

function resizeTo(o, drg, p, keepFree) {
  const a = rad(o.rot || 0);
  const dx = p.x - drg.anchor.x, dy = p.y - drg.anchor.y;
  const lx = dx * Math.cos(-a) - dy * Math.sin(-a);
  const ly = dx * Math.sin(-a) + dy * Math.cos(-a);
  const sx = (drg.h === 'ne' || drg.h === 'se') ? 1 : -1;
  const sy = (drg.h === 'se' || drg.h === 'sw') ? 1 : -1;

  let w = Math.max(6, lx * sx);
  let h = Math.max(6, ly * sy);

  const lockAspect = (o.type === 'image' || o.type === 'text') ? !keepFree : keepFree;
  if (lockAspect) {
    const r = drg.startW / drg.startH;
    if (w / h > r) w = h * r; else h = w / r;
  }

  if (o.type === 'text') {
    o.size = Math.max(4, drg.startSize * (w / drg.startW));
    measureText(o);
    w = o.w; h = o.h;
  } else { o.w = w; o.h = h; }

  const cx = drg.anchor.x + (sx * w / 2) * Math.cos(a) - (sy * h / 2) * Math.sin(a);
  const cy = drg.anchor.y + (sx * w / 2) * Math.sin(a) + (sy * h / 2) * Math.cos(a);
  o.x = cx - w / 2;
  o.y = cy - h / 2;
}

function applySnap(o, disabled) {
  State.snapLines = [];
  if (disabled) return;
  const d = State.doc, tol = 7 / State.zoom;
  const b = boundsOf(o);
  const safe = d.product.safe * PPI;
  const cx = (b.x + b.r) / 2, cy = (b.y + b.b) / 2;

  const xs = [[d.printW / 2, cx], [safe, b.x], [d.printW - safe, b.r]];
  const ys = [[d.printH / 2, cy], [safe, b.y], [d.printH - safe, b.b]];
  for (const [target, val] of xs)
    if (Math.abs(val - target) < tol) { o.x += target - val; State.snapLines.push({ axis: 'x', v: target }); break; }
  for (const [target, val] of ys)
    if (Math.abs(val - target) < tol) { o.y += target - val; State.snapLines.push({ axis: 'y', v: target }); break; }
}

/* ====================================================================== */
/*  IN-PLACE TEXT EDITING                                                 */
/* ====================================================================== */

function startInlineEdit(o) {
  if (State.editing === o) return;
  endInlineEdit();
  pushHistory();
  State.editing = o;
  editor.value = o.text;
  editor.classList.add('on');
  editRing.classList.add('on');
  positionEditor();
  render();
  editor.focus();
  editor.select();
  $('#stageTip').textContent = 'Type to change the words · Esc when you are done';
}

function positionEditor() {
  const o = State.editing;
  if (!o) return;
  const d = State.doc, z = State.zoom;
  const left = (d.pad.l + o.x) * z;
  const top  = (d.pad.t + o.y) * z;
  const w = o.w * z, h = o.h * z;

  Object.assign(editor.style, {
    left: left + 'px', top: top + 'px',
    width: Math.max(16, w) + 'px', height: h + 'px',
    font: `${o.italic ? 'italic ' : ''}${o.bold ? '700 ' : '400 '}${o.size * z}px ${o.font}`,
    lineHeight: (o.size * o.lineHeight * z) + 'px',
    letterSpacing: ((o.spacing || 0) * z) + 'px',
    color: o.fill,
    textAlign: o.align,
    transform: `rotate(${o.rot || 0}deg)`,
    textDecoration: o.underline ? 'underline' : 'none'
  });
  Object.assign(editRing.style, {
    left: (left - 5) + 'px', top: (top - 4) + 'px',
    width: (Math.max(16, w) + 10) + 'px', height: (h + 8) + 'px',
    transform: `rotate(${o.rot || 0}deg)`
  });
}

editor.addEventListener('input', () => {
  const o = State.editing;
  if (!o) return;
  o.text = editor.value;
  o.name = o.text.split('\n')[0].slice(0, 24) || 'Text';
  remeasureAnchored(o);
  $('#txtValue').value = o.text;   // keep the side panel in step
  render();
  buildLayers();
});

editor.addEventListener('keydown', e => {
  e.stopPropagation();
  if (e.key === 'Escape') { e.preventDefault(); endInlineEdit(); }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); endInlineEdit(); }
});
editor.addEventListener('blur', () => endInlineEdit());

function endInlineEdit(silent) {
  if (!State.editing) return;
  State.editing = null;
  editor.classList.remove('on');
  editRing.classList.remove('on');
  $('#stageTip').textContent = 'Double-click any words to edit them right here';
  if (!silent) { render(); buildCtxBar(); updatePreflight(); }
}

/* ====================================================================== */
/*  KEYBOARD                                                              */
/* ====================================================================== */

document.addEventListener('keydown', e => {
  const typing = /input|textarea|select/i.test(document.activeElement.tagName);
  const meta = e.ctrlKey || e.metaKey;

  if (meta && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (meta && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
  if (meta && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicateSelected(); return; }
  if (meta && e.key.toLowerCase() === 's') { e.preventDefault(); saveDesign(); return; }
  if (typing) return;

  if (e.key === 'Tab') { e.preventDefault(); togglePanel(); return; }

  const o = State.sel && State.doc.find(State.sel);
  if ((e.key === 'Delete' || e.key === 'Backspace') && o) { e.preventDefault(); deleteSelected(); return; }
  if (e.key === 'Escape') {
    /* close whatever is most recently opened first, rather than clearing the selection */
    if (pop.classList.contains('open')) { closePop(); return; }
    if ($('#modalBack').classList.contains('open')) { closeModal(); return; }
    State.sel = null; buildCtxBar(); buildLayers(); syncTextPane(); render();
    return;
  }
  if (e.key === 'Enter' && o && o.type === 'text') { e.preventDefault(); startInlineEdit(o); return; }

  if (o && !o.locked && e.key.startsWith('Arrow')) {
    e.preventDefault();
    const step = e.shiftKey ? 20 : 2;
    if (e.key === 'ArrowLeft')  o.x -= step;
    if (e.key === 'ArrowRight') o.x += step;
    if (e.key === 'ArrowUp')    o.y -= step;
    if (e.key === 'ArrowDown')  o.y += step;
    render();
  }
});

/* ====================================================================== */
/*  OBJECT ACTIONS                                                        */
/* ====================================================================== */

function addObject(o, opts = {}) {
  pushHistory();
  const d = State.doc;
  o.x = opts.x != null ? opts.x : d.printW / 2 - o.w / 2;
  o.y = opts.y != null ? opts.y : d.printH / 2 - o.h / 2;
  d.add(o);
  State.sel = o.id;
  fullRefresh();
  toast(`${o.name} added`);
  return o;
}

function deleteSelected() {
  if (!State.sel) return;
  endInlineEdit(true);
  pushHistory();
  State.doc.remove(State.sel);
  State.sel = null;
  fullRefresh();
}

function duplicateSelected() {
  const o = State.sel && State.doc.find(State.sel);
  if (!o) return;
  pushHistory();
  const c = JSON.parse(JSON.stringify(o));
  c.id = uid(); c.x += 16; c.y += 16;
  State.doc.add(c);
  State.sel = c.id;
  fullRefresh();
}

function alignSelected(how) {
  const o = State.sel && State.doc.find(State.sel);
  if (!o) return;
  pushHistory();
  const d = State.doc, b = boundsOf(o);
  const w = b.r - b.x, h = b.b - b.y;
  const safe = d.product.safe * PPI;
  if (how === 'left')    o.x += safe - b.x;
  if (how === 'hcentre') o.x += (d.printW - w) / 2 - b.x;
  if (how === 'right')   o.x += (d.printW - safe - w) - b.x;
  if (how === 'top')     o.y += safe - b.y;
  if (how === 'vcentre') o.y += (d.printH - h) / 2 - b.y;
  if (how === 'bottom')  o.y += (d.printH - safe - h) - b.y;
  render(); buildCtxBar(); updatePreflight();
}

/* ====================================================================== */
/*  CONTEXTUAL TOOLBAR                                                    */
/* ====================================================================== */

const ICON = {
  bold:'<b style="font-family:Georgia,serif">B</b>',
  italic:'<i style="font-family:Georgia,serif">I</i>',
  under:'<u>U</u>',
  alignL:'<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h11M3 18h15"/></svg>',
  alignC:'<svg viewBox="0 0 24 24"><path d="M3 6h18M7 12h10M5 18h14"/></svg>',
  alignR:'<svg viewBox="0 0 24 24"><path d="M3 6h18M10 12h11M6 18h15"/></svg>',
  front:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="13" height="13" rx="1"/><path d="M8 21h13V8"/></svg>',
  back:'<svg viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="1"/><path d="M16 3H3v13"/></svg>',
  dup:'<svg viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  trash:'<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  edit:'<svg viewBox="0 0 24 24"><path d="M11 4H4v16h16v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>',
  pos:'<svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="4"/></svg>',
  lock:'<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
};

function buildCtxBar() {
  const bar = $('#ctxBar');
  const o = State.sel && State.doc.find(State.sel);
  bar.innerHTML = o ? ctxForObject(o) : ctxForNothing();
  wireCtxBar(o, bar);
}

function ctxForNothing() {
  return `
    <span class="ctx-label"><span class="dot"></span>Nothing selected</span>
    <button class="tool" data-add="text">＋ Text</button>
    <button class="tool" data-add="graphic">＋ Graphic</button>
    <button class="tool" data-add="upload">＋ Your logo</button>
    <button class="tool" data-add="shape">＋ Shape</button>
    <div class="vline"></div>
    <span class="ctx-hint">Click something on the product to edit it, or
      <kbd>double-click</kbd> words to retype them</span>`;
}

function ctxForObject(o) {
  const common = `
    <div class="vline"></div>
    <div class="toolgroup">
      <button class="tool icon" data-order="front" title="Bring to front">${ICON.front}</button>
      <button class="tool icon" data-order="back" title="Send to back">${ICON.back}</button>
    </div>
    <button class="tool icon" data-act="pos" title="Position, size and rotation">${ICON.pos}</button>
    <button class="tool icon${o.locked ? ' on' : ''}" data-act="lock" title="${o.locked ? 'Unlock' : 'Lock so it cannot be moved'}">${ICON.lock}</button>
    <button class="tool icon" data-act="dup" title="Make a copy (Ctrl+D)">${ICON.dup}</button>
    <button class="tool icon danger" data-act="del" title="Delete">${ICON.trash}</button>`;

  if (o.type === 'text') {
    return `
      <span class="ctx-label"><span class="dot"></span>Text</span>
      <button class="tool" data-act="edit">${ICON.edit} Edit words</button>
      <select class="tool-select" data-set="font">
        ${FONTS.map(f => `<option value="${f.css}"${f.css === o.font ? ' selected' : ''}>${f.name}</option>`).join('')}
      </select>
      <div class="stepper">
        <button data-nudge="size:-2">−</button>
        <input type="number" data-set="size" value="${Math.round(o.size)}" min="4">
        <button data-nudge="size:2">+</button>
      </div>
      <button class="colorbtn" data-color="fill"><i style="background:${o.fill}"></i>Colour</button>
      <div class="toolgroup">
        <button class="tool icon${o.bold ? ' on' : ''}" data-toggle="bold" title="Bold">${ICON.bold}</button>
        <button class="tool icon${o.italic ? ' on' : ''}" data-toggle="italic" title="Italic">${ICON.italic}</button>
        <button class="tool icon${o.underline ? ' on' : ''}" data-toggle="underline" title="Underline">${ICON.under}</button>
      </div>
      <div class="toolgroup">
        <button class="tool icon${o.align === 'left' ? ' on' : ''}" data-align-text="left" title="Align left">${ICON.alignL}</button>
        <button class="tool icon${o.align === 'center' ? ' on' : ''}" data-align-text="center" title="Align centre">${ICON.alignC}</button>
        <button class="tool icon${o.align === 'right' ? ' on' : ''}" data-align-text="right" title="Align right">${ICON.alignR}</button>
      </div>
      <button class="tool" data-act="spacing">Spacing</button>
      ${common}`;
  }

  if (o.type === 'image') {
    const dpi = o.naturalW ? Math.round(o.naturalW / (o.w / PPI)) : null;
    const cls = !dpi ? '' : dpi < 100 ? 'err' : dpi < 150 ? 'warn' : '';
    return `
      <span class="ctx-label"><span class="dot"></span>Picture</span>
      ${dpi ? `<span class="badge ${cls}" title="How sharp this will print">${dpi} DPI
        <button class="helpbtn" data-help="dpi" style="margin-left:4px">?</button></span>` : ''}
      <button class="tool" data-act="fitw">Fit to width</button>
      <button class="tool" data-act="reset-ar">Original shape</button>
      <button class="tool" data-act="round">Rounded corners</button>
      <button class="tool" data-act="opacity">Fade</button>
      ${common}`;
  }

  /* rect / circle / line */
  const isLine = o.type === 'line';
  return `
    <span class="ctx-label"><span class="dot"></span>${isLine ? 'Line' : o.type === 'circle' ? 'Circle' : 'Box'}</span>
    ${!isLine ? `<button class="colorbtn" data-color="fill"><i style="background:${o.fill === 'none' ? 'repeating-linear-gradient(45deg,#eee,#eee 3px,#fff 3px,#fff 6px)' : o.fill}"></i>Fill</button>` : ''}
    <button class="colorbtn" data-color="stroke"><i style="background:${o.stroke || '#17324d'}"></i>${isLine ? 'Colour' : 'Border'}</button>
    <div class="stepper">
      <button data-nudge="strokeW:-1">−</button>
      <input type="number" data-set="strokeW" value="${Math.round(o.strokeW || 0)}" min="0">
      <button data-nudge="strokeW:1">+</button>
    </div>
    ${o.type === 'rect' ? `<button class="tool" data-act="round">Rounded corners</button>` : ''}
    <button class="tool" data-act="opacity">Fade</button>
    ${common}`;
}

function wireCtxBar(o, bar) {
  /* quick-add buttons (no selection) */
  bar.querySelectorAll('[data-add]').forEach(b => b.onclick = () => {
    const k = b.dataset.add;
    if (k === 'text')    { openPanel('text'); $('#txtValue').focus(); $('#txtValue').select(); }
    if (k === 'graphic') openPanel('clipart');
    if (k === 'upload')  openPanel('uploads');
    if (k === 'shape')   openPanel('shapes');
  });
  if (!o) return;

  const live = fn => e => { fn(e); render(); };

  bar.querySelectorAll('[data-toggle]').forEach(b => b.onclick = () => {
    pushHistory();
    const k = b.dataset.toggle;
    o[k] = !o[k];
    remeasureAnchored(o);
    render(); buildCtxBar();
  });

  bar.querySelectorAll('[data-align-text]').forEach(b => b.onclick = () => {
    pushHistory(); o.align = b.dataset.alignText; render(); buildCtxBar();
  });

  bar.querySelectorAll('[data-order]').forEach(b => b.onclick = () => {
    pushHistory(); State.doc.move(o.id, b.dataset.order); render(); buildLayers();
  });

  bar.querySelectorAll('[data-nudge]').forEach(b => b.onclick = () => {
    const [k, v] = b.dataset.nudge.split(':');
    pushHistory();
    o[k] = Math.max(k === 'size' ? 4 : 0, (o[k] || 0) + parseFloat(v));
    if (k === 'size') remeasureAnchored(o);
    if (k === 'strokeW' && o.strokeW > 0 && !o.stroke) o.stroke = '#17324d';
    render(); buildCtxBar();
  });

  bar.querySelectorAll('[data-set]').forEach(inp => {
    inp.onchange = () => pushHistory();
    inp.oninput = live(() => {
      const k = inp.dataset.set;
      const v = inp.tagName === 'SELECT' ? inp.value : parseFloat(inp.value);
      if (inp.tagName !== 'SELECT' && Number.isNaN(v)) return;
      o[k] = inp.tagName === 'SELECT' ? v : Math.max(k === 'size' ? 4 : 0, v);
      if (k === 'size' || k === 'font') remeasureAnchored(o);
      if (k === 'strokeW' && o.strokeW > 0 && !o.stroke) o.stroke = '#17324d';
    });
  });

  bar.querySelectorAll('[data-color]').forEach(b => b.onclick = () => openColorPop(b, o, b.dataset.color));

  bar.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
    const a = b.dataset.act;
    if (a === 'dup')  return duplicateSelected();
    if (a === 'del')  return deleteSelected();
    if (a === 'edit') return startInlineEdit(o);
    if (a === 'pos')  return openPositionPop(b, o);
    if (a === 'spacing') return openSpacingPop(b, o);
    if (a === 'round')   return openSliderPop(b, o, 'round', 'Corner rounding', 0, Math.round(Math.min(o.w, o.h) / 2));
    if (a === 'opacity') return openSliderPop(b, o, 'opacity', 'Fade (see-through)', 0.05, 1, 0.05);
    pushHistory();
    if (a === 'lock') { o.locked = !o.locked; buildLayers(); }
    if (a === 'fitw') { const r = o.h / o.w; o.w = State.doc.printW; o.h = o.w * r; o.x = 0; o.y = State.doc.printH / 2 - o.h / 2; }
    if (a === 'reset-ar' && o.naturalW) o.h = o.w * (o.naturalH / o.naturalW);
    render(); buildCtxBar(); updatePreflight();
  });

  bar.querySelectorAll('[data-help]').forEach(b => b.onclick = e => {
    e.stopPropagation(); openHelpPop(b, b.dataset.help);
  });
}

/* ====================================================================== */
/*  POPOVERS                                                              */
/* ====================================================================== */

const pop = $('#pop');
function openPop(anchor, html) {
  pop.innerHTML = html;
  pop.classList.add('open');
  const r = anchor.getBoundingClientRect();
  const pr = pop.getBoundingClientRect();
  pop.style.left = Math.max(8, Math.min(window.innerWidth - pr.width - 8, r.left)) + 'px';
  pop.style.top  = Math.min(window.innerHeight - pr.height - 8, r.bottom + 6) + 'px';
}
function closePop() { pop.classList.remove('open'); }
document.addEventListener('pointerdown', e => {
  if (!pop.classList.contains('open')) return;
  if (pop.contains(e.target) || e.target.closest('[data-color],[data-act],[data-help]')) return;
  closePop();
});

function openColorPop(anchor, o, key) {
  openPop(anchor, `<h4>${key === 'fill' ? 'Fill colour' : 'Line colour'}</h4>
    <div class="swatches" id="popSw"></div>
    <div style="margin-top:10px" class="row">
      <input type="color" class="input" id="popCustom" value="${/^#[0-9a-f]{6}$/i.test(o[key] || '') ? o[key] : '#17324d'}" style="padding:2px">
    </div>
    ${key === 'fill' && o.type !== 'text' ? `<label class="check" style="margin-top:10px">
      <input type="checkbox" id="popNoFill"${o.fill === 'none' ? ' checked' : ''}> No fill (see-through)</label>` : ''}`);

  const grid = $('#popSw');
  SWATCHES.forEach(c => {
    const b = document.createElement('button');
    b.className = 'sw' + (String(o[key]).toLowerCase() === c.toLowerCase() ? ' active' : '');
    b.style.background = c;
    b.onclick = () => {
      pushHistory(); o[key] = c;
      if (key === 'stroke' && !(o.strokeW > 0)) o.strokeW = o.type === 'line' ? 6 : 3;
      render(); buildCtxBar(); closePop();
    };
    grid.appendChild(b);
  });
  $('#popCustom').oninput = e => { o[key] = e.target.value; render(); };
  $('#popCustom').onchange = () => { buildCtxBar(); };
  const nf = $('#popNoFill');
  if (nf) nf.onchange = () => { pushHistory(); o.fill = nf.checked ? 'none' : '#2f6b9a'; render(); buildCtxBar(); };
}

function openPositionPop(anchor, o) {
  openPop(anchor, `<h4>Position &amp; size</h4>
    <div class="row" style="margin-bottom:9px">
      <div><label style="font-size:11px;color:var(--ink-2)">Across</label>
        <input class="input" id="pX" type="number" value="${Math.round(o.x)}"></div>
      <div><label style="font-size:11px;color:var(--ink-2)">Down</label>
        <input class="input" id="pY" type="number" value="${Math.round(o.y)}"></div>
    </div>
    <div class="row" style="margin-bottom:9px">
      <div><label style="font-size:11px;color:var(--ink-2)">Width</label>
        <input class="input" id="pW" type="number" value="${Math.round(o.w)}"${o.type === 'text' ? ' disabled' : ''}></div>
      <div><label style="font-size:11px;color:var(--ink-2)">Height</label>
        <input class="input" id="pH" type="number" value="${Math.round(o.h)}"${o.type === 'text' ? ' disabled' : ''}></div>
    </div>
    <div class="field"><label>Turn (degrees)</label>
      <input class="input" id="pR" type="number" value="${Math.round(o.rot || 0)}"></div>
    <h4>Snap to the page</h4>
    <div class="row" style="margin-bottom:6px">
      <button class="btn sm" data-al="left">Left</button>
      <button class="btn sm" data-al="hcentre">Centre</button>
      <button class="btn sm" data-al="right">Right</button>
    </div>
    <div class="row">
      <button class="btn sm" data-al="top">Top</button>
      <button class="btn sm" data-al="vcentre">Middle</button>
      <button class="btn sm" data-al="bottom">Bottom</button>
    </div>
    <p style="font-size:11px;color:var(--ink-3);margin-top:10px;line-height:1.5">
      Numbers are in hundredths of an inch from the top-left corner of the product.</p>`);

  const bind = (id, k) => $('#' + id).oninput = e => {
    const v = parseFloat(e.target.value);
    if (Number.isNaN(v)) return;
    o[k] = (k === 'w' || k === 'h') ? Math.max(4, v) : v;
    render();
  };
  bind('pX', 'x'); bind('pY', 'y'); bind('pR', 'rot');
  if (o.type !== 'text') { bind('pW', 'w'); bind('pH', 'h'); }
  pop.querySelectorAll('[data-al]').forEach(b => b.onclick = () => alignSelected(b.dataset.al));
}

function openSpacingPop(anchor, o) {
  openPop(anchor, `<h4>Letter spacing</h4>
    <input class="range" id="sSp" type="range" min="-5" max="40" step="0.5" value="${o.spacing || 0}">
    <h4>Line spacing</h4>
    <input class="range" id="sLh" type="range" min="0.8" max="2.4" step="0.02" value="${o.lineHeight}">
    <h4>Outline</h4>
    <input class="range" id="sOw" type="range" min="0" max="20" step="1" value="${o.strokeW || 0}">
    <div style="margin-top:9px"><input type="color" class="input" id="sOc" value="${o.stroke || '#ffffff'}" style="padding:2px"></div>`);
  const on = (id, fn) => $('#' + id).oninput = e => { fn(parseFloat(e.target.value) || 0); render(); };
  on('sSp', v => { o.spacing = v; remeasureAnchored(o); });
  on('sLh', v => { o.lineHeight = v; remeasureAnchored(o); });
  on('sOw', v => { o.strokeW = v; if (v > 0 && !o.stroke) o.stroke = '#ffffff'; });
  $('#sOc').oninput = e => { o.stroke = e.target.value; render(); };
}

function openSliderPop(anchor, o, key, title, min, max, step = 1) {
  openPop(anchor, `<h4>${title}</h4>
    <input class="range" id="slV" type="range" min="${min}" max="${max}" step="${step}" value="${o[key] == null ? max : o[key]}">`);
  $('#slV').oninput = e => { o[key] = parseFloat(e.target.value); render(); };
  $('#slV').onchange = () => pushHistory();
}

function openHelpPop(anchor, key) {
  const h = HELP[key];
  if (!h) return;
  openPop(anchor, `<h4>${h.title}</h4>
    <p style="font-size:12px;line-height:1.6;color:var(--ink-2);max-width:260px">${h.text}</p>
    <p style="font-size:12px;line-height:1.55;color:var(--steel-600);font-weight:600;margin-top:8px">${h.doThis}</p>`);
}

/* global help buttons outside the toolbar */
document.addEventListener('click', e => {
  const b = e.target.closest('.helpbtn');
  if (b && b.dataset.help) { e.stopPropagation(); openHelpPop(b, b.dataset.help); }
});

/* ====================================================================== */
/*  LEFT PANEL                                                            */
/* ====================================================================== */

const TAB_META = {
  products:  ['Product',    'Choose what you are printing'],
  templates: ['Designs',    'Start from something that already looks good'],
  text:      ['Text',       'Add words, or edit the ones you selected'],
  clipart:   ['Graphics',   'Ready-made pictures you can drop in'],
  uploads:   ['My files',   'Use your own logo or photo'],
  shapes:    ['Shapes',     'Boxes, circles and dividing lines'],
  background:['Colour',     'Background, garment colour and material'],
  layers:    ['Layers',     'Control what sits in front of what'],
  help:      ['Help',       'Every print term, explained simply']
};

function switchTab(tab) {
  State.tab = tab;
  $$('.rail-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $$('.pane').forEach(p => p.classList.toggle('active', p.id === 'pane-' + tab));
  $('#panelTitle').textContent = TAB_META[tab][0];
  $('#panelSub').textContent = TAB_META[tab][1];
  if (tab === 'layers') buildLayers();
  if (tab === 'text') syncTextPane();
}

function openPanel(tab) {
  if (!State.panelOpen) togglePanel(true);
  switchTab(tab);
}

function togglePanel(force) {
  State.panelOpen = force != null ? force : !State.panelOpen;
  app.classList.toggle('panel-closed', !State.panelOpen);
  $('#panelToggle').title = State.panelOpen
    ? 'Hide the panel for a bigger view (Tab)'
    : 'Show the tools panel (Tab)';
  setTimeout(() => { if (State.fit) setZoom(fitZoom(), true); else render(); }, 200);
}

/* ------------------------------------------------------------- products */
function buildProducts() {
  const wrap = $('#prodList');
  wrap.innerHTML = '';
  PRODUCTS.forEach(p => {
    const b = document.createElement('button');
    b.className = 'prod' + (p.id === State.doc.product.id ? ' active' : '');
    b.innerHTML = `<span class="thumb">${p.icon}</span>
      <span class="meta"><b>${p.name}</b><span>${p.blurb}</span></span>`;
    b.onclick = () => {
      if (p.id === State.doc.product.id) return;
      if (State.doc.objects.length &&
          !confirm(`Switch to ${p.name}?\n\nYour current artwork will be cleared, because the new product is a different size.`)) return;
      endInlineEdit(true);
      pushHistory();
      State.doc.setProduct(p);
      State.sel = null; State.fit = true;
      buildProducts(); buildTemplates(); buildBackground(); buildQtyTiers();
      fullRefresh();
      toast(`${p.name} ready`);
    };
    wrap.appendChild(b);
  });
}

/* ------------------------------------------------------------ templates */
function buildTemplates() {
  const wrap = $('#tplGrid');
  wrap.innerHTML = '';
  const list = TEMPLATES.filter(t => t.product === State.doc.product.id);
  if (!list.length) {
    wrap.innerHTML = `<p class="note" style="grid-column:1/-1">No ready-made designs for this product yet —
      start from blank and add text, graphics or your own logo.</p>`;
    return;
  }
  list.forEach(t => {
    const b = document.createElement('button');
    b.className = 'tile';
    b.innerHTML = `<span class="tpreview"></span><span class="tname">${t.name}<span>${t.tag}</span></span>`;
    b.querySelector('.tpreview').appendChild(templateThumb(t));
    b.onclick = () => {
      endInlineEdit(true);
      pushHistory();
      applyTemplate(State.doc, t);
      State.sel = null;
      fullRefresh();
      toast(`“${t.name}” applied — click any words to change them`);
    };
    wrap.appendChild(b);
  });
}

function templateThumb(t) {
  const p = PRODUCTS.find(x => x.id === t.product);
  const tmp = new DesignDoc(p);
  applyTemplate(tmp, t);
  const scale = 260 / tmp.printW;
  const c = document.createElement('canvas');
  c.width = Math.round(tmp.printW * scale);
  c.height = Math.round(tmp.printH * scale);
  const cx = c.getContext('2d');
  const opts = { scale, guides: false, mockup: false, backdrop: false,
    offset: { x: -tmp.pad.l, y: -tmp.pad.t } };
  Renderer.draw(cx, tmp, Object.assign({}, opts, { onImageLoad: () => Renderer.draw(cx, tmp, opts) }));
  return c;
}

/* ----------------------------------------------------------------- text */
const selText = () => { const o = State.sel && State.doc.find(State.sel); return o && o.type === 'text' ? o : null; };

function syncTextPane() {
  const o = selText();
  const ta = $('#txtValue');
  if (o) {
    if (document.activeElement !== ta) ta.value = o.text;
    $('#textPaneTitle').textContent = 'Editing selected text';
    $('#btnAddText').textContent = '＋ Add another';
    $('#btnDeselectText').style.display = '';
  } else {
    $('#textPaneTitle').textContent = 'Add words';
    $('#btnAddText').textContent = '＋ Add to design';
    $('#btnDeselectText').style.display = 'none';
  }
}

function buildTextPane() {
  const ta = $('#txtValue');

  /* typing here edits the selected text live, in both directions */
  ta.addEventListener('input', () => {
    const o = selText();
    if (!o) return;
    o.text = ta.value;
    o.name = o.text.split('\n')[0].slice(0, 24) || 'Text';
    remeasureAnchored(o);
    if (State.editing === o) { editor.value = ta.value; positionEditor(); }
    render(); buildLayers();
  });
  ta.addEventListener('focus', () => { if (selText()) pushHistory(); });

  $('#btnAddText').onclick = () => {
    const o = makeText({ text: ta.value || 'Your text here', size: 40, align: 'center' });
    o.name = o.text.split('\n')[0].slice(0, 24) || 'Text';
    measureText(o);
    addObject(o);
  };
  $('#btnDeselectText').onclick = () => {
    State.sel = null; endInlineEdit(true);
    buildCtxBar(); buildLayers(); syncTextPane(); render();
  };

  const presets = $('#txtPresets');
  presets.innerHTML = '';
  [['Big heading', 78, true], ['Heading', 52, true], ['Body text', 26, false], ['Small print', 15, false]]
    .forEach(([label, size, bold]) => {
      const b = document.createElement('button');
      b.className = 'chip';
      b.textContent = label;
      b.onclick = () => {
        const o = selText();
        if (o) { pushHistory(); o.size = size; o.bold = bold; remeasureAnchored(o); render(); buildCtxBar(); return; }
        const n = makeText({ text: ta.value || label, size, bold, align: 'center' });
        n.name = label; measureText(n); addObject(n);
      };
      presets.appendChild(b);
    });
}

/* -------------------------------------------------------------- clipart */
let clipCat = 'All';
function buildClipart() {
  const cats = ['All', ...new Set(CLIPART.map(c => c.cat))];
  const host = $('#clipCats');
  host.innerHTML = '';
  cats.forEach(c => {
    const b = document.createElement('button');
    b.className = 'chip' + (c === clipCat ? ' on' : '');
    b.textContent = c;
    b.onclick = () => { clipCat = c; buildClipart(); };
    host.appendChild(b);
  });
  paintClipart();
}
function paintClipart() {
  const grid = $('#clipGrid');
  grid.innerHTML = '';
  const list = CLIPART.filter(c => clipCat === 'All' || c.cat === clipCat);
  $('#clipCount').textContent = `${list.length} graphic${list.length === 1 ? '' : 's'}`;
  list.forEach(c => {
    const b = document.createElement('button');
    b.className = 'clip';
    b.title = c.name;
    b.innerHTML = c.svg;
    b.onclick = () => {
      const size = Math.min(State.doc.printW, State.doc.printH) * 0.34;
      addObject(makeImage(svgToDataURL(c.svg), { w: size, h: size, name: c.name, naturalW: 1024, naturalH: 1024 }));
    };
    grid.appendChild(b);
  });
}

/* -------------------------------------------------------------- uploads */
function buildUploads() {
  const drop = $('#dropzone'), input = $('#fileInput');
  drop.onclick = () => input.click();
  input.onchange = e => { handleFiles(e.target.files); input.value = ''; };
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('drag'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('drag'); }));
  drop.addEventListener('drop', e => handleFiles(e.dataTransfer.files));
  if (!State.uploads.length) State.uploads = SAMPLE_UPLOADS.map(makeSampleUpload);
  paintUploads();
}

function handleFiles(files) {
  for (const f of files) {
    if (!/^image\/(png|jpeg|jpg|gif|webp|svg\+xml)$/.test(f.type)) { toast(`${f.name}: that file type won't work`, 'err'); continue; }
    if (f.size > 8 * 1024 * 1024) { toast(`${f.name}: bigger than the 8 MB limit`, 'err'); continue; }
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => {
        State.uploads.unshift({ name: f.name, src: r.result, w: im.naturalWidth, h: im.naturalHeight });
        paintUploads();
        placeUpload(State.uploads[0]);
      };
      im.src = r.result;
    };
    r.readAsDataURL(f);
  }
}

function makeSampleUpload(s) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, s.c1); g.addColorStop(1, s.c2);
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  if (s.kind === 'photo') {
    x.globalAlpha = 0.2; x.fillStyle = '#fff';
    for (let i = 0; i < 26; i++) {
      x.beginPath(); x.arc(Math.random() * 512, Math.random() * 512, 20 + Math.random() * 90, 0, Math.PI * 2); x.fill();
    }
    x.globalAlpha = 1;
  } else {
    x.fillStyle = 'rgba(255,255,255,.95)';
    x.font = '700 210px Inter, Arial, sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(s.label, 256, 268);
  }
  return { name: s.name, src: c.toDataURL('image/png'), w: 512, h: 512 };
}

function paintUploads() {
  const grid = $('#uploadGrid');
  grid.innerHTML = '';
  State.uploads.forEach(u => {
    const b = document.createElement('button');
    b.className = 'clip';
    b.title = `${u.name} · ${u.w}×${u.h} pixels`;
    b.innerHTML = `<img src="${u.src}" alt="">`;
    b.onclick = () => placeUpload(u);
    grid.appendChild(b);
  });
}

function placeUpload(u) {
  const w = Math.min(State.doc.printW * 0.5, u.w);
  addObject(makeImage(u.src, { w, h: w * (u.h / u.w), name: u.name, naturalW: u.w, naturalH: u.h }));
}

/* --------------------------------------------------------------- shapes */
function buildShapes() {
  const defs = [
    ['rect',   'Box',          () => makeShape('rect',   { w: 300, h: 180 })],
    ['round',  'Rounded box',  () => makeShape('rect',   { w: 300, h: 180, round: 40 })],
    ['circle', 'Circle',       () => makeShape('circle', { w: 220, h: 220 })],
    ['line',   'Line',         () => makeShape('line',   { w: 320, h: 8, strokeW: 8, stroke: '#17324d' })],
    ['band',   'Colour band',  () => makeShape('rect',   { w: State.doc.printW, h: State.doc.printH * 0.22, fill: '#2f6b9a' })],
    ['frame',  'Frame',        () => makeShape('rect',   { w: State.doc.printW * 0.86, h: State.doc.printH * 0.86, fill: 'none', stroke: '#17324d', strokeW: 6 })]
  ];
  const grid = $('#shapeGrid');
  grid.innerHTML = '';
  defs.forEach(([k, label, mk]) => {
    const b = document.createElement('button');
    b.className = 'tile';
    b.innerHTML = `<span class="tpreview">${shapeIcon(k)}</span><span class="tname">${label}</span>`;
    b.onclick = () => addObject(mk());
    grid.appendChild(b);
  });
}
function shapeIcon(k) {
  const s = {
    rect:'<rect x="14" y="20" width="52" height="34" fill="#2f6b9a"/>',
    round:'<rect x="14" y="20" width="52" height="34" rx="10" fill="#2f6b9a"/>',
    circle:'<circle cx="40" cy="37" r="19" fill="#2f6b9a"/>',
    line:'<rect x="12" y="35" width="56" height="5" rx="2.5" fill="#17324d"/>',
    band:'<rect x="6" y="28" width="68" height="18" fill="#2f6b9a"/>',
    frame:'<rect x="14" y="18" width="52" height="38" fill="none" stroke="#17324d" stroke-width="4"/>'
  }[k];
  return `<svg viewBox="0 0 80 74" width="70%">${s}</svg>`;
}

/* ----------------------------------------------------------- background */
function buildBackground() {
  const d = State.doc;
  const garmentSec = $('#garmentSec');
  if (d.product.garment) {
    garmentSec.style.display = '';
    const row = $('#garmentSwatches');
    row.innerHTML = '';
    d.product.garment.forEach(c => {
      const b = document.createElement('button');
      b.className = 'sw' + (c === d.garmentColor ? ' active' : '');
      b.style.background = c;
      b.onclick = () => { pushHistory(); d.garmentColor = c; buildBackground(); render(); };
      row.appendChild(b);
    });
  } else garmentSec.style.display = 'none';

  const bgSec = $('#bgSec');
  if (d.product.surface === 'transparent') bgSec.style.display = 'none';
  else {
    bgSec.style.display = '';
    buildSwatchRow($('#bgSwatches'), d.side.bg || '#ffffff', hex => {
      pushHistory(); d.side.bg = hex; render(); updatePreflight();
    });
  }
  buildStock();
}

function buildStock() {
  const sel = $('#stockSel');
  sel.innerHTML = State.doc.product.stock.map(s => `<option${s === State.doc.stock ? ' selected' : ''}>${s}</option>`).join('');
  sel.onchange = () => {
    State.doc.stock = sel.value;
    updatePrice();
    $('#jobSize').textContent = `${sizeLabel(State.doc.product)} · ${State.doc.stock}`;
  };
}

function buildSwatchRow(host, value, onPick) {
  host.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'swatches';
  SWATCHES.forEach(c => {
    const b = document.createElement('button');
    b.className = 'sw' + (c.toLowerCase() === String(value).toLowerCase() ? ' active' : '');
    b.style.background = c;
    b.onclick = () => {
      $$('.sw', grid).forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      custom.value = c;
      onPick(c);
    };
    grid.appendChild(b);
  });
  host.appendChild(grid);
  const custom = document.createElement('input');
  custom.type = 'color';
  custom.className = 'input';
  custom.style.cssText = 'padding:2px;margin-top:9px';
  custom.value = /^#[0-9a-f]{6}$/i.test(value) ? value : '#ffffff';
  custom.oninput = () => { $$('.sw', grid).forEach(x => x.classList.remove('active')); onPick(custom.value); };
  host.appendChild(custom);
}

/* --------------------------------------------------------------- layers */
function buildLayers() {
  const host = $('#layerList');
  host.innerHTML = '';
  const arr = State.doc.objects;
  if (!arr.length) {
    host.innerHTML = `<p class="note">Nothing on this side yet. Add words, a graphic or your own logo from the icons on the left.</p>`;
    return;
  }
  [...arr].reverse().forEach(o => {
    const b = document.createElement('button');
    b.className = 'layer' + (o.id === State.sel ? ' active' : '');
    const ico = o.type === 'text' ? 'T' : o.type === 'image' ? '🖼' : o.type === 'circle' ? '●' : o.type === 'line' ? '—' : '▭';
    b.innerHTML = `<span class="lico">${ico}</span>
      <span class="lname">${escapeHtml(o.name || o.type)}</span>
      <span class="lact" data-a="vis" title="Show or hide">${o.visible === false ? '🚫' : '👁'}</span>
      <span class="lact" data-a="lock" title="Lock in place">${o.locked ? '🔒' : '🔓'}</span>`;
    b.onclick = e => {
      const a = e.target.dataset && e.target.dataset.a;
      if (a === 'vis') { pushHistory(); o.visible = o.visible === false; }
      else if (a === 'lock') { pushHistory(); o.locked = !o.locked; }
      else State.sel = o.id;
      buildLayers(); buildCtxBar(); syncTextPane(); render(); updatePreflight();
    };
    host.appendChild(b);
  });
}
const escapeHtml = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

/* ----------------------------------------------------------------- help */
function buildHelp() {
  const host = $('#helpList');
  host.innerHTML = Object.values(HELP).map(h =>
    `<div class="note" style="margin-bottom:9px"><b>${h.title}</b><br>${h.text}
     <span class="do">${h.doThis}</span></div>`).join('');
}

/* ====================================================================== */
/*  SIDES · PRICE · PREFLIGHT                                             */
/* ====================================================================== */

function buildSideTabs() {
  const host = $('#sideTabs');
  const sides = State.doc.product.sides;
  host.innerHTML = '';
  host.style.display = sides.length > 1 ? '' : 'none';
  sides.forEach((s, i) => {
    const b = document.createElement('button');
    b.textContent = s;
    b.className = i === State.doc.activeSide ? 'active' : '';
    b.onclick = () => {
      endInlineEdit(true);
      State.doc.activeSide = i;
      State.sel = null;
      buildSideTabs(); buildBackground(); buildLayers(); buildCtxBar(); syncTextPane(); render();
    };
    host.appendChild(b);
  });
}

function buildQtyTiers() {
  const host = $('#qtyTiers');
  host.innerHTML = '';
  State.doc.product.price.tiers.forEach(t => {
    const b = document.createElement('button');
    b.className = t.q === State.doc.qty ? 'active' : '';
    b.innerHTML = `<b>${t.q}</b><span>${t.q === 1 ? 'unit' : 'units'}</span>`;
    b.onclick = () => { State.doc.qty = t.q; buildQtyTiers(); updatePrice(); };
    host.appendChild(b);
  });
}

function updatePrice() {
  const p = priceFor(State.doc);
  $('#priceTotal').textContent = '$' + p.total.toFixed(2);
  $('#priceUnit').textContent = `$${p.unit.toFixed(3)} each · ${State.doc.qty} × ${State.doc.stock}`;
  const save = $('#priceSave');
  if (p.save > 0.5) { save.style.display = ''; save.textContent = `You save $${p.save.toFixed(2)}`; }
  else save.style.display = 'none';
}

function updatePreflight() {
  const issues = preflight(State.doc);
  const el = $('#preflight');
  const errs = issues.filter(i => i.level === 'err').length;
  if (!issues.length) { el.className = 'badge'; el.textContent = '✓ Ready to print'; }
  else if (errs)      { el.className = 'badge err';  el.textContent = `${issues.length} thing${issues.length > 1 ? 's' : ''} to fix`; }
  else                { el.className = 'badge warn'; el.textContent = `${issues.length} thing${issues.length > 1 ? 's' : ''} to check`; }
  el.onclick = () => openPreflight(issues);
  el.style.cursor = 'pointer';
}

/* ====================================================================== */
/*  MODALS                                                                */
/* ====================================================================== */

function openModal(title, sub, bodyHtml, footHtml) {
  $('#modalTitle').textContent = title;
  $('#modalSub').textContent = sub || '';
  $('#modalBody').innerHTML = bodyHtml;
  $('#modalFoot').innerHTML = footHtml || `<button class="btn" data-close>Close</button>`;
  $('#modalBack').classList.add('open');
  $$('#modalFoot [data-close]').forEach(b => b.onclick = closeModal);
}
function closeModal() { $('#modalBack').classList.remove('open'); }
$('#modalClose').onclick = closeModal;
$('#modalBack').addEventListener('click', e => { if (e.target.id === 'modalBack') closeModal(); });

function openProof() {
  endInlineEdit(true);
  const d = State.doc;
  const figs = d.product.sides.map((s, i) =>
    `<figure><img src="${exportSide(d, i, { dpi: 150, mockup: false })}" alt="${s}">
     <figcaption>${s} — exactly as it will print</figcaption></figure>`).join('');
  const issues = preflight(d);
  const p = priceFor(d);

  openModal('Check my design', 'This is your artwork without the on-screen guides.', `
    <div class="proof">${figs}</div>
    <div style="max-width:640px;margin:24px auto 0">
      <table class="spec">
        <tr><td>Product</td><td><b>${d.product.name}</b></td></tr>
        <tr><td>Finished size</td><td>${sizeLabel(d.product)}</td></tr>
        <tr><td>Material</td><td>${d.stock}</td></tr>
        <tr><td>Sides printed</td><td>${d.sides.filter(s => s.objects.length).length} of ${d.product.sides.length}</td></tr>
        <tr><td>Quantity</td><td>${d.qty}</td></tr>
        <tr><td>Total</td><td><b>$${p.total.toFixed(2)}</b> ($${p.unit.toFixed(3)} each)</td></tr>
        <tr><td>Our checks</td><td>${issues.length
          ? issues.map(i => `<div style="margin-bottom:4px">• ${escapeHtml(i.msg)}</div>`).join('')
          : '<b style="color:var(--ok)">Nothing to flag — this is good to go.</b>'}</td></tr>
      </table>
      <p style="font-size:12px;color:var(--ink-3);margin-top:14px;line-height:1.6">
        Read every word out loud before approving. Typos are the single most common
        reason a print job has to be redone.</p>
      <p style="font-size:12px;color:var(--ink-3);margin-top:8px;line-height:1.6">
        <b style="color:var(--navy)">About the download:</b> your copy is stamped
        <b>PROOF · NOT FOR PRINT</b> so it can't be mistaken for the final artwork.
        The clean, unmarked file is produced once the order is placed.</p>
    </div>`,
    `<button class="btn" data-close>Keep editing</button>
     <button class="btn primary" id="btnDownload">Download a watermarked copy</button>`);

  $('#btnDownload').onclick = () => {
    d.product.sides.forEach((s, i) => {
      const a = document.createElement('a');
      a.href = exportSide(d, i, { dpi: 300, mockup: false, watermark: true });
      a.download = `${d.product.id}-${s.toLowerCase()}-300dpi.png`;
      a.click();
    });
    toast('Watermarked proof downloaded', 'ok');
  };
}

function openPreflight(issues) {
  const rows = issues.length
    ? issues.map(i => `<div class="issue">
        <span class="badge ${i.level === 'err' ? 'err' : 'warn'}">${i.level === 'err' ? 'Fix' : 'Check'}</span>
        <span>${escapeHtml(i.msg)}</span></div>`).join('')
    : `<div class="issue" style="justify-content:center;text-align:center;display:block;padding:26px">
        <b style="color:var(--ok)">Everything checks out.</b>
        <p style="color:var(--ink-3);margin-top:6px">Your artwork sits safely inside the cut lines and every
        picture is sharp enough to print.</p></div>`;
  openModal('Design check', 'Warnings are advice, not blockers — you can carry on regardless.',
    `<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${rows}</div>`);
}

function openWelcome() {
  openModal('Welcome to Print Studio', 'Three things worth knowing before you start.', `
    <div style="max-width:560px;margin:0 auto">
      <div class="note" style="margin-bottom:10px"><b>1 · The red line is the bleed</b><br>
        ${HELP.bleed.text}<span class="do">${HELP.bleed.doThis}</span></div>
      <div class="note" style="margin-bottom:10px"><b>2 · The blue line is the safe zone</b><br>
        ${HELP.safe.text}<span class="do">${HELP.safe.doThis}</span></div>
      <div class="note"><b>3 · Just double-click to change words</b><br>
        Any text on the product can be retyped in place — no need to hunt through menus.
        <span class="do">Try it on the design that's already loaded.</span></div>
    </div>`,
    `<button class="btn primary" data-close>Start designing</button>`);
}

/* ====================================================================== */
/*  SAVE / LOAD                                                           */
/* ====================================================================== */

const STORE_KEY = 'navibutech.printstudio.v1';
const SEEN_KEY  = 'navibutech.printstudio.seen';

function saveDesign() {
  endInlineEdit(true);
  try {
    localStorage.setItem(STORE_KEY, State.doc.snapshot());
    toast('Saved in this browser', 'ok');
  } catch { toast('Could not save — browser storage is full', 'err'); }
}
function loadDesign() {
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) { toast('No saved design found yet', 'err'); return; }
  endInlineEdit(true);
  pushHistory();
  State.doc.restore(raw);
  State.sel = null; State.fit = true;
  buildProducts(); buildTemplates(); buildBackground(); buildQtyTiers();
  fullRefresh();
  toast('Saved design reopened', 'ok');
}
function clearSide() {
  if (!State.doc.objects.length) return;
  if (!confirm(`Clear everything on ${State.doc.product.sides[State.doc.activeSide]}?`)) return;
  endInlineEdit(true);
  pushHistory();
  State.doc.side.objects = [];
  State.sel = null;
  fullRefresh();
}

/* ====================================================================== */
/*  TOASTS                                                                */
/* ====================================================================== */

function toast(msg, kind = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + kind;
  t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

/* ====================================================================== */
/*  BOOT                                                                  */
/* ====================================================================== */

function boot() {
  State.doc = new DesignDoc(PRODUCTS[0]);

  $$('.rail-btn').forEach(b => b.onclick = () => {
    if (State.panelOpen && State.tab === b.dataset.tab) togglePanel(false);
    else openPanel(b.dataset.tab);
  });
  $('#panelToggle').onclick = () => togglePanel();

  buildProducts(); buildTemplates(); buildTextPane(); buildClipart();
  buildUploads(); buildShapes(); buildBackground(); buildQtyTiers(); buildHelp();
  switchTab('templates');

  $('#btnUndo').onclick = undo;
  $('#btnRedo').onclick = redo;
  $('#btnSave').onclick = saveDesign;
  $('#btnLoad').onclick = loadDesign;
  $('#btnPreview').onclick = openProof;
  $('#btnClear').onclick = clearSide;
  $('#btnCart').onclick = () => {
    const errs = preflight(State.doc).filter(i => i.level === 'err');
    if (errs.length) { openPreflight(preflight(State.doc)); return; }
    const p = priceFor(State.doc);
    toast(`Added to cart — ${State.doc.qty} × ${State.doc.product.name}, $${p.total.toFixed(2)}`, 'ok');
  };

  $('#btnZoomIn').onclick  = () => setZoom(State.zoom * 1.2);
  $('#btnZoomOut').onclick = () => setZoom(State.zoom / 1.2);
  $('#btnZoomFit').onclick = () => setZoom(fitZoom(), true);

  const toggle = (btn, key, cls) => $(btn).onclick = e => {
    State[key] = !State[key];
    e.currentTarget.classList.toggle('on', State[key]);
    if (cls) app.classList.toggle(cls, !State[key]);
    if (State.fit) setZoom(fitZoom(), true); else render();
  };
  toggle('#btnGuides', 'guides');
  toggle('#btnMockup', 'mockup');
  toggle('#btnRulers', 'rulers', 'no-rulers');
  ['#btnGuides', '#btnMockup', '#btnRulers'].forEach(s => $(s).classList.add('on'));

  stageEl.addEventListener('wheel', e => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    setZoom(State.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1));
  }, { passive: false });

  window.addEventListener('resize', () => { if (State.fit) setZoom(fitZoom(), true); else drawRulers(); });

  applyTemplate(State.doc, TEMPLATES[0]);
  syncHistoryButtons();
  fullRefresh();
  setTimeout(drawRulers, 60);

  if (!localStorage.getItem(SEEN_KEY)) {
    try { localStorage.setItem(SEEN_KEY, '1'); } catch {}
    setTimeout(openWelcome, 500);
  }
}

document.addEventListener('DOMContentLoaded', boot);
