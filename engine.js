/* =========================================================================
   ENGINE — document model, canvas renderer, hit-testing, transforms, export
   Plain script (no modules) so the prototype runs straight from file://
   ========================================================================= */

/* ------------------------------------------------------------------ utils */
const uid = () => 'o' + Math.random().toString(36).slice(2, 9);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const deg = r => r * 180 / Math.PI;
const rad = d => d * Math.PI / 180;
const svgToDataURL = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

/* Shared offscreen context used for text measurement. */
const _measureCtx = document.createElement('canvas').getContext('2d');

/* Image cache: dataURL/src -> HTMLImageElement */
const IMG_CACHE = new Map();
function getImage(src, onload) {
  if (IMG_CACHE.has(src)) {
    const im = IMG_CACHE.get(src);
    if (im.complete && im.naturalWidth) return im;
    return null;
  }
  const im = new Image();
  im.onload = () => onload && onload(im);
  im.onerror = () => { im._failed = true; onload && onload(im); };
  im.src = src;
  IMG_CACHE.set(src, im);
  return im.complete && im.naturalWidth ? im : null;
}

/* --------------------------------------------------- mockup padding table
   Padding around the print area, in inches, per product. */
const MOCKUP_PAD = {
  tshirt: { l: 4,   r: 4,   t: 6,   b: 5   },
  mug:    { l: 1.4, r: 1.4, t: 1.1, b: 1.1 },
  sign:   { l: 2,   r: 2,   t: 1.5, b: 5   },
  banner: { l: 5,   r: 5,   t: 4,   b: 12  }
};

/* ====================================================================== */
/*  DOCUMENT                                                              */
/* ====================================================================== */

class DesignDoc {
  constructor(product) { this.setProduct(product); }

  setProduct(product) {
    this.product = product;
    this.stock = product.stock[0];
    this.qty = product.price.tiers[0].q;
    this.activeSide = 0;
    this.garmentColor = product.garment ? product.garment[0] : null;
    this.sides = product.sides.map(() => ({ bg: product.surface === 'transparent' ? null : '#ffffff', objects: [] }));
  }

  /* ---- geometry (design units) ---- */
  get printW() { return this.product.w * PPI; }
  get printH() { return this.product.h * PPI; }
  get pad() {
    const p = this.product;
    if (p.mockup && MOCKUP_PAD[p.mockup]) {
      const m = MOCKUP_PAD[p.mockup];
      return { l: m.l * PPI, r: m.r * PPI, t: m.t * PPI, b: m.b * PPI };
    }
    const v = (p.bleed + 0.22) * PPI;
    return { l: v, r: v, t: v, b: v };
  }
  get canvasW() { const p = this.pad; return this.printW + p.l + p.r; }
  get canvasH() { const p = this.pad; return this.printH + p.t + p.b; }

  get side() { return this.sides[this.activeSide]; }
  get objects() { return this.side.objects; }

  add(obj) {
    obj.id = obj.id || uid();
    this.objects.push(obj);
    return obj;
  }
  remove(id) {
    const i = this.objects.findIndex(o => o.id === id);
    if (i > -1) this.objects.splice(i, 1);
  }
  find(id) { return this.objects.find(o => o.id === id); }

  move(id, dir) {
    const arr = this.objects, i = arr.findIndex(o => o.id === id);
    if (i < 0) return;
    const [o] = arr.splice(i, 1);
    const j = dir === 'front' ? arr.length
            : dir === 'back'  ? 0
            : dir === 'up'    ? clamp(i + 1, 0, arr.length)
            :                   clamp(i - 1, 0, arr.length);
    arr.splice(j, 0, o);
  }

  /* ---- serialisation ---- */
  snapshot() {
    return JSON.stringify({
      product: this.product.id, stock: this.stock, qty: this.qty,
      activeSide: this.activeSide, garmentColor: this.garmentColor, sides: this.sides
    });
  }
  restore(json) {
    const d = typeof json === 'string' ? JSON.parse(json) : json;
    const p = PRODUCTS.find(x => x.id === d.product);
    if (p) this.product = p;
    this.stock = d.stock; this.qty = d.qty;
    this.activeSide = d.activeSide; this.garmentColor = d.garmentColor;
    this.sides = d.sides;
  }
}

/* ====================================================================== */
/*  OBJECT FACTORIES                                                      */
/* ====================================================================== */

const BASE_OBJ = () => ({
  id: uid(), x: 0, y: 0, w: 100, h: 100, rot: 0,
  opacity: 1, locked: false, visible: true
});

function makeText(props = {}) {
  const o = Object.assign(BASE_OBJ(), {
    type: 'text', name: 'Text',
    text: 'Your text here',
    font: 'Inter, Arial, sans-serif',
    size: 40, fill: '#111827',
    align: 'center', bold: false, italic: false, underline: false,
    spacing: 0, lineHeight: 1.22,
    stroke: null, strokeW: 0, curve: 0
  }, props);
  measureText(o);
  return o;
}

function makeImage(src, props = {}) {
  return Object.assign(BASE_OBJ(), {
    type: 'image', name: 'Image', src,
    naturalW: props.naturalW || 0, naturalH: props.naturalH || 0,
    round: 0
  }, props);
}

function makeShape(kind, props = {}) {
  return Object.assign(BASE_OBJ(), {
    type: kind, name: kind === 'rect' ? 'Rectangle' : kind === 'circle' ? 'Circle' : 'Line',
    fill: kind === 'line' ? null : '#4f46e5',
    stroke: kind === 'line' ? '#111827' : null,
    strokeW: kind === 'line' ? 6 : 0,
    round: 0
  }, props);
}

/* --------------------------------------------------------- text measuring */
function fontString(o) {
  return `${o.italic ? 'italic ' : ''}${o.bold ? '700 ' : '400 '}${o.size}px ${o.font}`;
}
function textLines(o) { return String(o.text).split('\n'); }

function measureText(o) {
  _measureCtx.font = fontString(o);
  if ('letterSpacing' in _measureCtx) _measureCtx.letterSpacing = (o.spacing || 0) + 'px';
  let max = 0;
  for (const ln of textLines(o)) max = Math.max(max, _measureCtx.measureText(ln).width);
  if ('letterSpacing' in _measureCtx) _measureCtx.letterSpacing = '0px';
  o.w = Math.max(4, max);
  o.h = Math.max(4, textLines(o).length * o.size * o.lineHeight);
  return o;
}

/* Re-measure while keeping the anchor implied by the text alignment. */
function remeasureAnchored(o) {
  const oldW = o.w, oldH = o.h;
  measureText(o);
  if (o.align === 'center') o.x -= (o.w - oldW) / 2;
  else if (o.align === 'right') o.x -= (o.w - oldW);
  o.y -= (o.h - oldH) / 2;
}

/* ====================================================================== */
/*  RENDERER                                                              */
/* ====================================================================== */

const Renderer = {
  /* opts: {scale, guides, mockup, selection, hover, guidesSnap, onImageLoad} */
  draw(ctx, doc, opts = {}) {
    const scale = opts.scale || 1;
    const pad = doc.pad;
    const W = doc.canvasW, H = doc.canvasH;

    ctx.save();
    ctx.scale(scale, scale);
    if (opts.offset) ctx.translate(opts.offset.x, opts.offset.y);

    /* backdrop behind the whole canvas (skipped for print-area-only export) */
    if (opts.backdrop !== false) {
      ctx.fillStyle = doc.product.mockup ? '#f3f5f9' : '#e9edf4';
      ctx.fillRect(0, 0, W, H);
    }

    /* product mockup (garment, mug, sign, banner) */
    if (opts.mockup !== false && doc.product.mockup) {
      Mockup[doc.product.mockup](ctx, doc, pad);
    }

    /* ---- print area ---- */
    ctx.save();
    ctx.translate(pad.l, pad.t);

    const pw = doc.printW, ph = doc.printH, cr = (doc.product.corner || 0) * PPI;
    ctx.save();
    roundRectPath(ctx, 0, 0, pw, ph, cr);
    ctx.clip();

    if (doc.side.bg) { ctx.fillStyle = doc.side.bg; ctx.fillRect(0, 0, pw, ph); }

    for (const o of doc.objects) {
      if (o.visible === false) continue;
      if (opts.hideId && o.id === opts.hideId) continue; // being typed into live
      this.drawObject(ctx, o, opts);
    }
    ctx.restore();

    /* ---- guides ---- */
    if (opts.guides) {
      const b = doc.product.bleed * PPI, s = doc.product.safe * PPI;
      ctx.lineWidth = Math.max(1, 1.2 / scale);
      ctx.setLineDash([7 / scale, 5 / scale]);
      if (b > 0) {
        ctx.strokeStyle = (window.STUDIO_GUIDES && window.STUDIO_GUIDES.bleed) || '#dc2626';
        roundRectPath(ctx, -b, -b, pw + b * 2, ph + b * 2, cr ? cr + b : 0);
        ctx.stroke();
      }
      ctx.strokeStyle = '#94a3b8';
      roundRectPath(ctx, 0, 0, pw, ph, cr); ctx.stroke();
      if (s > 0) {
        ctx.strokeStyle = (window.STUDIO_GUIDES && window.STUDIO_GUIDES.safe) || '#0ea5e9';
        roundRectPath(ctx, s, s, pw - s * 2, ph - s * 2, Math.max(0, cr - s));
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    /* ---- snap guides ---- */
    if (opts.snapLines && opts.snapLines.length) {
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = Math.max(1, 1 / scale);
      ctx.setLineDash([6 / scale, 4 / scale]);
      for (const g of opts.snapLines) {
        ctx.beginPath();
        if (g.axis === 'x') { ctx.moveTo(g.v, -40); ctx.lineTo(g.v, ph + 40); }
        else { ctx.moveTo(-40, g.v); ctx.lineTo(pw + 40, g.v); }
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    /* ---- selection chrome ---- */
    if (opts.selection) {
      const o = doc.find(opts.selection);
      if (o) this.drawSelection(ctx, o, scale);
    }

    ctx.restore(); // print area
    ctx.restore(); // scale
  },

  drawObject(ctx, o, opts) {
    ctx.save();
    ctx.globalAlpha = o.opacity == null ? 1 : o.opacity;
    ctx.translate(o.x + o.w / 2, o.y + o.h / 2);
    ctx.rotate(rad(o.rot || 0));
    ctx.translate(-o.w / 2, -o.h / 2);

    switch (o.type) {
      case 'text':   this.drawText(ctx, o); break;
      case 'image':  this.drawImage(ctx, o, opts); break;
      case 'rect':   this.drawRect(ctx, o); break;
      case 'circle': this.drawCircle(ctx, o); break;
      case 'line':   this.drawLine(ctx, o); break;
    }
    ctx.restore();
  },

  drawText(ctx, o) {
    ctx.font = fontString(o);
    if ('letterSpacing' in ctx) ctx.letterSpacing = (o.spacing || 0) + 'px';
    ctx.textBaseline = 'top';
    ctx.textAlign = o.align === 'center' ? 'center' : o.align === 'right' ? 'right' : 'left';
    const ax = o.align === 'center' ? o.w / 2 : o.align === 'right' ? o.w : 0;
    const lh = o.size * o.lineHeight;
    const lines = textLines(o);

    lines.forEach((ln, i) => {
      const y = i * lh + (lh - o.size) / 2;
      if (o.stroke && o.strokeW > 0) {
        ctx.lineWidth = o.strokeW; ctx.strokeStyle = o.stroke;
        ctx.lineJoin = 'round'; ctx.strokeText(ln, ax, y);
      }
      ctx.fillStyle = o.fill;
      ctx.fillText(ln, ax, y);
      if (o.underline) {
        const wd = ctx.measureText(ln).width;
        const ux = o.align === 'center' ? ax - wd / 2 : o.align === 'right' ? ax - wd : ax;
        ctx.fillRect(ux, y + o.size * 1.02, wd, Math.max(1, o.size * 0.06));
      }
    });
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  },

  drawImage(ctx, o, opts) {
    const im = getImage(o.src, opts && opts.onImageLoad);
    if (!im) { // still loading — light placeholder
      ctx.fillStyle = '#e9edf4'; ctx.fillRect(0, 0, o.w, o.h);
      return;
    }
    if (im._failed) {
      ctx.fillStyle = '#fee2e2'; ctx.fillRect(0, 0, o.w, o.h);
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, o.w - 2, o.h - 2);
      return;
    }
    ctx.save();
    if (o.round > 0) { roundRectPath(ctx, 0, 0, o.w, o.h, Math.min(o.round, Math.min(o.w, o.h) / 2)); ctx.clip(); }
    ctx.drawImage(im, 0, 0, o.w, o.h);
    ctx.restore();
  },

  drawRect(ctx, o) {
    roundRectPath(ctx, 0, 0, o.w, o.h, Math.min(o.round || 0, Math.min(o.w, o.h) / 2));
    if (o.fill && o.fill !== 'none') { ctx.fillStyle = o.fill; ctx.fill(); }
    if (o.stroke && o.strokeW > 0) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.strokeW; ctx.stroke(); }
  },

  drawCircle(ctx, o) {
    ctx.beginPath();
    ctx.ellipse(o.w / 2, o.h / 2, o.w / 2, o.h / 2, 0, 0, Math.PI * 2);
    if (o.fill && o.fill !== 'none') { ctx.fillStyle = o.fill; ctx.fill(); }
    if (o.stroke && o.strokeW > 0) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.strokeW; ctx.stroke(); }
  },

  drawLine(ctx, o) {
    ctx.beginPath();
    ctx.moveTo(0, o.h / 2); ctx.lineTo(o.w, o.h / 2);
    ctx.strokeStyle = o.stroke || '#111827';
    ctx.lineWidth = Math.max(1, o.strokeW || 4);
    ctx.lineCap = 'round';
    ctx.stroke();
  },

  drawSelection(ctx, o, scale) {
    const hs = HANDLE / scale;
    ctx.save();
    ctx.translate(o.x + o.w / 2, o.y + o.h / 2);
    ctx.rotate(rad(o.rot || 0));

    ctx.strokeStyle = o.locked ? '#f59e0b' : '#4f46e5';
    ctx.lineWidth = 1.4 / scale;
    ctx.setLineDash(o.locked ? [5 / scale, 4 / scale] : []);
    ctx.strokeRect(-o.w / 2, -o.h / 2, o.w, o.h);
    ctx.setLineDash([]);

    if (!o.locked) {
      /* rotate stem */
      ctx.beginPath();
      ctx.moveTo(0, -o.h / 2);
      ctx.lineTo(0, -o.h / 2 - ROT_OFF / scale);
      ctx.stroke();
      circleHandle(ctx, 0, -o.h / 2 - ROT_OFF / scale, hs * 0.62);

      for (const [dx, dy] of [[-1,-1],[1,-1],[1,1],[-1,1]])
        squareHandle(ctx, dx * o.w / 2, dy * o.h / 2, hs);
    }
    ctx.restore();
  }
};

const HANDLE = 9;    // screen px
const ROT_OFF = 26;  // screen px

function squareHandle(ctx, x, y, s) {
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#4f46e5';
  ctx.beginPath(); ctx.rect(x - s / 2, y - s / 2, s, s);
  ctx.fill(); ctx.stroke();
}
function circleHandle(ctx, x, y, r) {
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#4f46e5';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
}
function roundRectPath(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r || 0, Math.min(Math.abs(w), Math.abs(h)) / 2));
  ctx.beginPath();
  if (!r) { ctx.rect(x, y, w, h); return; }
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y,     x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x,     y + h, r);
  ctx.arcTo(x,     y + h, x,     y,     r);
  ctx.arcTo(x,     y,     x + w, y,     r);
  ctx.closePath();
}

/* ====================================================================== */
/*  PRODUCT MOCKUPS  (drawn in canvas space, print area at pad.l/pad.t)    */
/* ====================================================================== */

const Mockup = {
  tshirt(ctx, doc, pad) {
    const W = doc.canvasW, H = doc.canvasH;
    const c = doc.garmentColor || '#ffffff';
    const dark = isDark(c);
    const shade = dark ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.09)';

    const bodyL = W * 0.16, bodyR = W * 0.84;
    const shoulderY = H * 0.10, hemY = H * 0.955;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(bodyL, shoulderY + H * 0.06);
    ctx.lineTo(W * 0.30, shoulderY);            // left shoulder
    ctx.quadraticCurveTo(W * 0.5, shoulderY + H * 0.055, W * 0.70, shoulderY);
    ctx.lineTo(bodyR, shoulderY + H * 0.06);
    ctx.lineTo(W * 0.965, H * 0.34);            // right sleeve
    ctx.lineTo(W * 0.845, H * 0.40);
    ctx.lineTo(W * 0.845, hemY);
    ctx.lineTo(W * 0.155, hemY);
    ctx.lineTo(W * 0.155, H * 0.40);
    ctx.lineTo(W * 0.035, H * 0.34);            // left sleeve
    ctx.closePath();
    ctx.fillStyle = c;
    ctx.shadowColor = 'rgba(16,24,40,.20)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 8;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    /* soft body shading */
    const g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, shade); g.addColorStop(0.22, 'rgba(0,0,0,0)');
    g.addColorStop(0.78, 'rgba(0,0,0,0)'); g.addColorStop(1, shade);
    ctx.fillStyle = g; ctx.fill();

    /* collar */
    ctx.beginPath();
    ctx.ellipse(W * 0.5, shoulderY + H * 0.028, W * 0.115, H * 0.030, 0, 0, Math.PI);
    ctx.lineWidth = Math.max(3, W * 0.012);
    ctx.strokeStyle = dark ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.20)';
    ctx.stroke();

    /* hem + sleeve seams */
    ctx.lineWidth = Math.max(2, W * 0.005);
    ctx.strokeStyle = dark ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.10)';
    line(ctx, W * 0.155, hemY - H * 0.018, W * 0.845, hemY - H * 0.018);
    line(ctx, W * 0.155, H * 0.40, W * 0.075, H * 0.355);
    line(ctx, W * 0.845, H * 0.40, W * 0.925, H * 0.355);
    ctx.restore();
  },

  mug(ctx, doc, pad) {
    const W = doc.canvasW, H = doc.canvasH;
    const bl = pad.l * 0.55, br = W - pad.r * 0.55;
    const bt = pad.t * 0.45, bb = H - pad.b * 0.45;

    ctx.save();
    /* handle */
    ctx.beginPath();
    ctx.ellipse(br + (br - bl) * 0.055, (bt + bb) / 2, (br - bl) * 0.10, (bb - bt) * 0.27, 0, -Math.PI / 2.05, Math.PI / 2.05);
    ctx.lineWidth = (bb - bt) * 0.11;
    ctx.strokeStyle = '#e6e9ef'; ctx.stroke();
    ctx.lineWidth = (bb - bt) * 0.11 - 6;
    ctx.strokeStyle = '#f7f9fc'; ctx.stroke();

    /* body */
    ctx.shadowColor = 'rgba(16,24,40,.18)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
    roundRectPath(ctx, bl, bt, br - bl, bb - bt, (br - bl) * 0.035);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.shadowColor = 'transparent';

    const g = ctx.createLinearGradient(bl, 0, br, 0);
    g.addColorStop(0, 'rgba(0,0,0,.13)'); g.addColorStop(0.14, 'rgba(0,0,0,0)');
    g.addColorStop(0.85, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.13)');
    ctx.fillStyle = g; ctx.fill();

    /* rim */
    ctx.beginPath();
    ctx.ellipse((bl + br) / 2, bt, (br - bl) / 2, (bb - bt) * 0.045, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#eef1f6'; ctx.fill();
    ctx.strokeStyle = '#d7dce6'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  },

  sign(ctx, doc, pad) {
    const W = doc.canvasW, H = doc.canvasH;
    const bl = pad.l * 0.5, br = W - pad.r * 0.5;
    const bt = pad.t * 0.5, bb = pad.t + doc.printH + pad.b * 0.16;

    ctx.save();
    /* ground */
    ctx.fillStyle = '#dfe8dd';
    ctx.fillRect(0, H * 0.90, W, H * 0.10);

    /* stakes */
    ctx.fillStyle = '#c7ccd6';
    ctx.fillRect(W * 0.30, bb - 10, W * 0.022, H * 0.94 - bb);
    ctx.fillRect(W * 0.68, bb - 10, W * 0.022, H * 0.94 - bb);

    /* board */
    ctx.shadowColor = 'rgba(16,24,40,.20)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
    roundRectPath(ctx, bl, bt, br - bl, bb - bt, 10);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.restore();
  },

  banner(ctx, doc, pad) {
    const W = doc.canvasW, H = doc.canvasH;
    const bl = pad.l * 0.55, br = W - pad.r * 0.55;
    const bt = pad.t * 0.35, bb = pad.t + doc.printH + pad.b * 0.10;

    ctx.save();
    /* pole */
    ctx.fillStyle = '#cbd2dd';
    ctx.fillRect(W * 0.5 - W * 0.006, bt, W * 0.012, bb - bt);

    /* banner face */
    ctx.shadowColor = 'rgba(16,24,40,.20)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bl, bt, br - bl, bb - bt);
    ctx.shadowColor = 'transparent';

    /* top rail */
    ctx.fillStyle = '#9aa4b5';
    roundRectPath(ctx, bl - 6, bt - 14, br - bl + 12, 14, 6); ctx.fill();

    /* base */
    const baseY = bb + (H - bb) * 0.42;
    ctx.fillStyle = '#8e98a8';
    roundRectPath(ctx, W * 0.5 - (br - bl) * 0.34, baseY, (br - bl) * 0.68, (H - bb) * 0.30, 14); ctx.fill();
    ctx.fillStyle = '#aab3c1';
    roundRectPath(ctx, W * 0.5 - (br - bl) * 0.34, baseY, (br - bl) * 0.68, (H - bb) * 0.10, 14); ctx.fill();
    ctx.restore();
  }
};

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function isDark(hex) {
  const c = hex.replace('#', '');
  const n = c.length === 3 ? c.split('').map(x => x + x).join('') : c;
  const r = parseInt(n.slice(0, 2), 16), g = parseInt(n.slice(2, 4), 16), b = parseInt(n.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) < 140;
}

/* ====================================================================== */
/*  HIT TESTING & TRANSFORMS                                              */
/* ====================================================================== */

/* World point -> object-local point (undo rotation about centre). */
function toLocal(o, px, py) {
  const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
  const a = -rad(o.rot || 0);
  const dx = px - cx, dy = py - cy;
  return {
    x: dx * Math.cos(a) - dy * Math.sin(a) + o.w / 2,
    y: dx * Math.sin(a) + dy * Math.cos(a) + o.h / 2
  };
}
/* Object-local point -> world point. */
function toWorld(o, lx, ly) {
  const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
  const a = rad(o.rot || 0);
  const dx = lx - o.w / 2, dy = ly - o.h / 2;
  return { x: dx * Math.cos(a) - dy * Math.sin(a) + cx, y: dx * Math.sin(a) + dy * Math.cos(a) + cy };
}

const HANDLE_ORDER = ['nw', 'ne', 'se', 'sw'];

/* Which handle (if any) is under the point? scale = screen px per design unit. */
function hitHandle(o, px, py, scale) {
  if (o.locked) return null;
  const tol = (HANDLE / scale) * 0.9;
  const rotPt = toWorld(o, o.w / 2, -ROT_OFF / scale);
  if (Math.hypot(px - rotPt.x, py - rotPt.y) <= tol) return 'rot';
  const corners = {
    nw: toWorld(o, 0, 0), ne: toWorld(o, o.w, 0),
    se: toWorld(o, o.w, o.h), sw: toWorld(o, 0, o.h)
  };
  for (const k of HANDLE_ORDER) {
    const c = corners[k];
    if (Math.abs(px - c.x) <= tol && Math.abs(py - c.y) <= tol) return k;
  }
  return null;
}

function hitObject(doc, px, py) {
  const arr = doc.objects;
  for (let i = arr.length - 1; i >= 0; i--) {
    const o = arr[i];
    if (o.visible === false) continue;
    const l = toLocal(o, px, py);
    const pad = o.type === 'line' ? Math.max(8, o.strokeW) : 0;
    if (l.x >= -pad && l.x <= o.w + pad && l.y >= -pad && l.y <= o.h + pad) return o;
  }
  return null;
}

function boundsOf(o) {
  const pts = [toWorld(o, 0, 0), toWorld(o, o.w, 0), toWorld(o, o.w, o.h), toWorld(o, 0, o.h)];
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  return { x: Math.min(...xs), y: Math.min(...ys), r: Math.max(...xs), b: Math.max(...ys) };
}

/* ====================================================================== */
/*  TEMPLATES  (fractional coords -> design units)                        */
/* ====================================================================== */

function applyTemplate(doc, tpl) {
  const pw = doc.printW, ph = doc.printH;
  doc.sides = doc.product.sides.map((_, i) => {
    const src = tpl.sides[Math.min(i, tpl.sides.length - 1)];
    return {
      bg: src.bg,
      objects: src.objects.map(t => {
        const o = templateObject(t, pw, ph);
        if (!o) return null;
        if (t.rot) o.rot = t.rot;
        if (t.opacity != null) o.opacity = t.opacity;
        return o;
      }).filter(Boolean)
    };
  });
  doc.activeSide = 0;
}

/* -------------------------------------------------------------------------
   The inverse: turn a finished design into a reusable template.
   Coordinates become fractions of the print area, so the same template can be
   applied to a differently sized product later.
   ------------------------------------------------------------------------- */
function designToTemplate(doc) {
  const pw = doc.printW, ph = doc.printH;
  const clipFor = src => {
    const hit = CLIPART.find(c => svgToDataURL(c.svg) === src);
    return hit ? hit.id : null;
  };

  const convert = o => {
    const base = { rot: o.rot || 0, opacity: o.opacity == null ? 1 : o.opacity };
    if (o.type === 'text') {
      const size = o.size / ph;
      return { ...base, type: 'text', text: o.text, font: o.font, fill: o.fill,
        align: o.align, size,
        spacing: o.size ? (o.spacing || 0) / (o.size * 0.06) : 0,
        x: o.align === 'center' ? (o.x + o.w / 2) / pw
         : o.align === 'right'  ? (o.x + o.w) / pw
         :                        o.x / pw,
        y: o.y / ph };
    }
    if (o.type === 'rect')
      return { ...base, type: 'rect', x: o.x / pw, y: o.y / ph, w: o.w / pw, h: o.h / ph,
        fill: o.fill, stroke: o.stroke || null, sw: (o.strokeW || 0) / ph };
    if (o.type === 'circle')
      return { ...base, type: 'circle', x: (o.x + o.w / 2) / pw, y: (o.y + o.h / 2) / ph,
        r: (o.w / 2) / Math.min(pw, ph), fill: o.fill,
        stroke: o.stroke || null, sw: (o.strokeW || 0) / ph };
    if (o.type === 'line')
      return { ...base, type: 'line', x: o.x / pw, y: (o.y + o.h / 2) / ph,
        w: o.w / pw, stroke: o.stroke, sw: (o.strokeW || 4) / ph };
    if (o.type === 'image') {
      const clip = clipFor(o.src);
      if (clip) return { ...base, type: 'clip', clip, x: o.x / pw, y: o.y / ph, w: o.w / pw };
      return { ...base, type: 'image', src: o.src, name: o.name,
        x: o.x / pw, y: o.y / ph, w: o.w / pw, h: o.h / ph,
        round: (o.round || 0) / ph, naturalW: o.naturalW, naturalH: o.naturalH };
    }
    return null;
  };

  return {
    sides: doc.sides.map(side => ({
      bg: side.bg,
      objects: side.objects.filter(o => o.visible !== false).map(convert).filter(Boolean)
    }))
  };
}

function templateObject(t, pw, ph) {
  switch (t.type) {
    case 'text': {
      const o = makeText({
        text: t.text, font: t.font, size: t.size * ph, fill: t.fill,
        align: t.align, spacing: (t.spacing || 0) * (t.size * ph) * 0.06, name: t.text.slice(0, 22)
      });
      measureText(o);
      /* A template is defined in fractions, so a long line can overrun a wide
         product. Shrink to fit rather than letting it run off the edge. */
      const maxW = pw * 0.94;
      if (o.w > maxW) {
        o.size *= maxW / o.w;
        o.spacing *= maxW / o.w;
        measureText(o);
      }
      o.y = t.y * ph;
      o.x = t.align === 'center' ? t.x * pw - o.w / 2
          : t.align === 'right'  ? t.x * pw - o.w
          :                        t.x * pw;
      return o;
    }
    case 'rect': {
      const o = makeShape('rect', {
        x: t.x * pw, y: t.y * ph, w: t.w * pw, h: t.h * ph,
        fill: t.fill, stroke: t.stroke || null, strokeW: (t.sw || 0) * ph, name: 'Shape'
      });
      return o;
    }
    case 'circle': {
      const r = t.r * Math.min(pw, ph);
      return makeShape('circle', {
        x: t.x * pw - r, y: t.y * ph - r, w: r * 2, h: r * 2,
        fill: t.fill, stroke: t.stroke || null, strokeW: (t.sw || 0) * ph, name: 'Circle'
      });
    }
    case 'line': {
      const sw = (t.sw || 0.005) * ph;
      return makeShape('line', {
        x: t.x * pw, y: t.y * ph - sw / 2, w: t.w * pw, h: sw,
        stroke: t.stroke, strokeW: sw, name: 'Divider'
      });
    }
    case 'clip': {
      const c = CLIPART.find(c => c.id === t.clip);
      const w = t.w * pw;
      return makeImage(svgToDataURL(c.svg), {
        x: t.x * pw, y: t.y * ph, w, h: w, name: c.name, naturalW: 512, naturalH: 512
      });
    }
    /* A template authored in the studio can hold any placed image, not only
       library clipart, so carry the source through. */
    case 'image': {
      return makeImage(t.src, {
        x: t.x * pw, y: t.y * ph, w: t.w * pw, h: t.h * ph,
        name: t.name || 'Image', round: (t.round || 0) * ph,
        naturalW: t.naturalW || 1024, naturalH: t.naturalH || 1024
      });
    }
  }
}

/* ====================================================================== */
/*  PREFLIGHT                                                             */
/* ====================================================================== */

function preflight(doc) {
  const issues = [];
  const safe = doc.product.safe * PPI;
  const pw = doc.printW, ph = doc.printH;

  doc.sides.forEach((side, si) => {
    const sideName = doc.product.sides[si];
    for (const o of side.objects) {
      if (o.visible === false) continue;
      const b = boundsOf(o);
      if (b.x < safe - 1 || b.y < safe - 1 || b.r > pw - safe + 1 || b.b > ph - safe + 1) {
        issues.push({ level: 'warn', side: si, id: o.id,
          msg: `“${o.name}” on ${sideName} crosses the safe zone — it may be trimmed off.` });
      }
      if (o.type === 'image' && o.naturalW) {
        const dpi = o.naturalW / (o.w / PPI);
        if (dpi < 150) {
          issues.push({ level: dpi < 100 ? 'err' : 'warn', side: si, id: o.id,
            msg: `“${o.name}” on ${sideName} is ${Math.round(dpi)} DPI at this size (300 recommended).` });
        }
      }
    }
    if (!side.objects.length && si === 0) {
      issues.push({ level: 'warn', side: si, id: null, msg: `${sideName} is empty.` });
    }
  });
  return issues;
}

/* ====================================================================== */
/*  PRICING                                                               */
/* ====================================================================== */

function priceFor(doc) {
  const p = doc.product.price;
  const tiers = p.tiers;
  let tier = tiers[0];
  for (const t of tiers) if (doc.qty >= t.q) tier = t;

  const stockIdx = doc.product.stock.indexOf(doc.stock);
  const stockMult = 1 + stockIdx * 0.12;
  const sidesUsed = doc.sides.filter(s => s.objects.length).length;
  const sideMult = doc.product.sides.length > 1 && sidesUsed > 1 ? 1.18 : 1;

  const unit = tier.u * stockMult * sideMult;
  const total = p.base * stockMult + unit * doc.qty;
  const list = tiers[0].u * stockMult * sideMult * doc.qty + p.base * stockMult;
  return { unit, total, save: Math.max(0, list - total), tier };
}

/* ====================================================================== */
/*  EXPORT                                                                */
/* ====================================================================== */

/* Renders one side to a data URL. dpi 300 by default. */
function exportSide(doc, sideIndex, { dpi = 300, mockup = false, guides = false, watermark = false } = {}) {
  const prev = doc.activeSide;
  doc.activeSide = sideIndex;

  const scale = dpi / PPI;
  const pad = doc.pad;
  const useW = mockup ? doc.canvasW : doc.printW;
  const useH = mockup ? doc.canvasH : doc.printH;

  const c = document.createElement('canvas');
  c.width = Math.round(useW * scale);
  c.height = Math.round(useH * scale);
  const ctx = c.getContext('2d');

  Renderer.draw(ctx, doc, {
    scale, guides, mockup,
    backdrop: mockup,
    offset: mockup ? null : { x: -pad.l, y: -pad.t }
  });

  if (watermark) drawWatermark(ctx, c.width, c.height);

  doc.activeSide = prev;
  return c.toDataURL('image/png');
}

/* ---------------------------------------------------------------- watermark
   Tiled diagonal mark for downloaded proofs. Drawn as a light fill with a dark
   outline so it stays readable over both pale paper and dark artwork.
   Production files are generated without it once an order is placed. */
function drawWatermark(ctx, w, h, opts = {}) {
  const text = opts.text || 'NaviBuTech Print Studio  ·  PROOF  ·  NOT FOR PRINT';
  const short = opts.short || 'PROOF';
  const diag = Math.hypot(w, h);

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-Math.atan2(h, w));
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';

  /* --- repeating small mark, evenly across the whole face --- */
  const fs = Math.max(9, Math.min(w, h) * 0.024);
  ctx.font = `600 ${fs}px Inter, Arial, sans-serif`;
  const stepY = fs * 4;
  const stepX = ctx.measureText(text).width + fs * 2.5;
  ctx.lineWidth = Math.max(0.8, fs * 0.13);
  for (let y = -diag; y <= diag; y += stepY) {
    const row = Math.round((y + diag) / stepY);
    const offset = (row % 2) * (stepX / 2);
    for (let x = -diag + offset; x <= diag; x += stepX) {
      ctx.strokeStyle = 'rgba(15,36,56,.20)';
      ctx.fillStyle   = 'rgba(255,255,255,.26)';
      ctx.strokeText(text, x, y);
      ctx.fillText(text, x, y);
    }
  }

  /* --- one large mark through the middle --- */
  const bigSize = Math.min(w, h) * 0.19;
  ctx.font = `800 ${bigSize}px Inter, Arial, sans-serif`;
  ctx.lineWidth = Math.max(2, bigSize * 0.045);
  ctx.strokeStyle = 'rgba(15,36,56,.34)';
  ctx.fillStyle   = 'rgba(255,255,255,.40)';
  ctx.strokeText(short, 0, 0);
  ctx.fillText(short, 0, 0);

  ctx.restore();
}
