/* NaviBuTech Print Studio — generated bundle. Edit the sources, not this. */
(function () {
'use strict';

/* ==================== data.js ==================== */
/* =========================================================================
   DEMO DATA — brand, products, templates, clipart, fonts, palettes, help
   Everything here is fake/sample content for the prototype.
   ========================================================================= */

const PPI = 100; // design-space pixels per inch (design units)

/* ------------------------------------------------------------------ brand
   Palette lifted from the NaviBuTech scope document. */
const BRAND = {
  name: 'NaviBuTech',
  product: 'Print Studio',
  navy: '#17324d',
  steel: '#2f6b9a',
  grey: '#6b7280',
  surface: '#f3f5f7',
  line: '#d7dee5'
};

/* ------------------------------------------------------- plain-English help
   Shown in tooltips and the "What does this mean?" popovers. The real print
   term is kept — the explanation sits underneath it. */
const HELP = {
  bleed: {
    title: 'Bleed',
    text: 'Extra colour that runs past the edge of the paper. Cutting machines drift by a hair, so we print slightly bigger and trim it off. If your background stops exactly at the edge, you can end up with a thin white sliver.',
    doThis: 'Push any background colour or photo all the way to the red line.'
  },
  safe: {
    title: 'Safe zone',
    text: 'The area guaranteed to survive the cut. Anything outside the blue line risks being trimmed away.',
    doThis: 'Keep text, logos and anything you must be able to read inside the blue line.'
  },
  trim: {
    title: 'Trim line',
    text: 'Where the blade actually cuts. This is the finished size of your product.',
    doThis: 'Nothing to do — it is just the final edge.'
  },
  dpi: {
    title: 'DPI (dots per inch)',
    text: 'How much detail an image has once printed. Screens are forgiving; paper is not. A photo that looks crisp on your monitor can print blurry if it is stretched too large.',
    doThis: 'Aim for 300. Below 150 we will warn you — make the image smaller on the page, or upload a bigger file.'
  },
  stock: {
    title: 'Stock / material',
    text: 'The paper or material your job is printed on. Heavier stock feels more premium and costs a little more.',
    doThis: 'Matte is the safe everyday choice. Gloss makes photos pop.'
  },
  sides: {
    title: 'Sides',
    text: 'Front and back are designed separately. You are charged for double-sided only if you actually put something on the second side.',
    doThis: 'Switch sides with the tabs above the product.'
  },
  proof: {
    title: 'Proof',
    text: 'A preview of exactly what will be printed, without the on-screen guides. This is your last check before it goes to press.',
    doThis: 'Read every word out loud. Typos are the number one reason for reprints.'
  }
};

/* ---------------------------------------------------------------- palettes */
const SWATCHES = [
  '#000000','#17324d','#1f2937','#374151','#6b7280','#9ca3af','#d1d5db','#ffffff',
  '#2f6b9a','#0ea5e9','#0891b2','#0f766e','#15803d','#4d7c0f','#ca8a04','#d97706',
  '#ea580c','#dc2626','#be123c','#a21caf','#7c3aed','#4f46e5','#1e40af','#0c4a6e',
  '#fca5a5','#fdba74','#fde68a','#bbf7d0','#a5f3fc','#bfdbfe','#ddd6fe','#fbcfe8'
];

const FONTS = [
  { name:'Inter',            css:'Inter, Arial, sans-serif' },
  { name:'Georgia',          css:'Georgia, serif' },
  { name:'Times New Roman',  css:'"Times New Roman", Times, serif' },
  { name:'Arial',            css:'Arial, Helvetica, sans-serif' },
  { name:'Trebuchet MS',     css:'"Trebuchet MS", sans-serif' },
  { name:'Verdana',          css:'Verdana, Geneva, sans-serif' },
  { name:'Courier New',      css:'"Courier New", monospace' },
  { name:'Impact',           css:'Impact, Haettenschweiler, sans-serif' },
  { name:'Palatino',         css:'"Palatino Linotype", "Book Antiqua", serif' },
  { name:'Garamond',         css:'Garamond, serif' },
  { name:'Brush Script MT',  css:'"Brush Script MT", cursive' },
  { name:'Tahoma',           css:'Tahoma, sans-serif' }
];

/* ---------------------------------------------------------------- clipart
   Inline SVGs so the prototype runs fully offline and stays vector-sharp. */
const CLIPART = [
  /* ---------------------------------------------------------- Business */
  { id:'briefcase', name:'Briefcase', cat:'Business', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M6 22h52v30a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z"/><path fill="none" stroke="#17324d" stroke-width="4" d="M23 22v-6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6"/><rect x="6" y="32" width="52" height="6" fill="#17324d" opacity=".35"/><rect x="27" y="31" width="10" height="8" rx="2" fill="#17324d"/></svg>` },
  { id:'chartbar', name:'Bar chart', cat:'Business', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="34" width="11" height="22" fill="#9ec5e0"/><rect x="26" y="22" width="11" height="34" fill="#2f6b9a"/><rect x="44" y="10" width="11" height="46" fill="#17324d"/></svg>` },
  { id:'chartline', name:'Growth', cat:'Business', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="none" stroke="#2f6b9a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M7 45l13-14 10 8 16-21"/><path fill="#17324d" d="M36 16h14v14z"/><path stroke="#d7dee5" stroke-width="3" d="M7 56h50"/></svg>` },
  { id:'handshake', name:'Handshake', cat:'Business', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#9ec5e0" d="M2 24h12v18H2z"/><path fill="#9ec5e0" d="M50 24h12v18H50z"/><path fill="#2f6b9a" d="M14 26l8-5h9l-6 6 12 9-4 5-9-6-4 5-8-6z"/><path fill="#17324d" d="M50 26l-8-5H31l9 8 8 6-3 5-6-4-3 4-5-4"/><path fill="none" stroke="#17324d" stroke-width="3" stroke-linecap="round" d="M31 21h11l8 5"/></svg>` },
  { id:'bulb', name:'Idea', cat:'Business', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#f5b301" d="M32 4a20 20 0 0 0-12 36v6h24v-6A20 20 0 0 0 32 4z"/><rect x="24" y="48" width="16" height="6" rx="3" fill="#17324d"/><rect x="26" y="56" width="12" height="5" rx="2.5" fill="#17324d"/></svg>` },
  { id:'target', name:'Target', cat:'Business', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="26" fill="#e3edf5"/><circle cx="32" cy="32" r="17" fill="#2f6b9a"/><circle cx="32" cy="32" r="8" fill="#fff"/><circle cx="32" cy="32" r="4" fill="#dc2626"/></svg>` },
  { id:'building', name:'Office', cat:'Business', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="14" width="24" height="44" fill="#2f6b9a"/><rect x="34" y="26" width="20" height="32" fill="#17324d"/><g fill="#e3edf5"><rect x="15" y="20" width="6" height="6"/><rect x="24" y="20" width="6" height="6"/><rect x="15" y="31" width="6" height="6"/><rect x="24" y="31" width="6" height="6"/><rect x="15" y="42" width="6" height="6"/><rect x="24" y="42" width="6" height="6"/><rect x="39" y="33" width="5" height="5"/><rect x="46" y="33" width="5" height="5"/><rect x="39" y="44" width="5" height="5"/><rect x="46" y="44" width="5" height="5"/></g></svg>` },
  { id:'verified', name:'Verified', cat:'Business', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M32 3l7 6 9-1 3 9 8 5-4 8 4 8-8 5-3 9-9-1-7 6-7-6-9 1-3-9-8-5 4-8-4-8 8-5 3-9 9 1z"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M21 32l8 8 15-16"/></svg>` },

  /* ----------------------------------------------------------- Contact */
  { id:'phone', name:'Phone', cat:'Contact', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M16 4c-4 0-8 4-8 8 0 26 18 44 44 44 4 0 8-4 8-8v-8l-14-6-6 8c-8-4-14-10-18-18l8-6-6-14z"/></svg>` },
  { id:'mail', name:'Email', cat:'Contact', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="12" width="56" height="40" rx="4" fill="#2f6b9a"/><path fill="none" stroke="#e3edf5" stroke-width="4" d="M6 16l26 20 26-20"/></svg>` },
  { id:'pin', name:'Location', cat:'Contact', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#dc2626" d="M32 2C21 2 12 11 12 22c0 15 20 40 20 40s20-25 20-40c0-11-9-20-20-20z"/><circle cx="32" cy="22" r="8" fill="#fff"/></svg>` },
  { id:'globe', name:'Website', cat:'Contact', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="27" fill="#2f6b9a"/><g fill="none" stroke="#e3edf5" stroke-width="3"><path d="M5 32h54M32 5c8 8 8 46 0 54M32 5c-8 8-8 46 0 54M11 16c12 7 30 7 42 0M11 48c12-7 30-7 42 0"/></g></svg>` },
  { id:'wifi', name:'Wi-Fi', cat:'Contact', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#2f6b9a" stroke-width="6" stroke-linecap="round"><path d="M8 24a34 34 0 0 1 48 0M18 34a20 20 0 0 1 28 0"/></g><circle cx="32" cy="48" r="6" fill="#2f6b9a"/></svg>` },
  { id:'clock', name:'Opening hours', cat:'Contact', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="27" fill="#e3edf5" stroke="#2f6b9a" stroke-width="5"/><path fill="none" stroke="#17324d" stroke-width="5" stroke-linecap="round" d="M32 15v18l12 7"/></svg>` },
  { id:'calendar', name:'Calendar', cat:'Contact', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="12" width="52" height="46" rx="5" fill="#e3edf5"/><rect x="6" y="12" width="52" height="14" rx="5" fill="#2f6b9a"/><g fill="#17324d"><rect x="15" y="6" width="6" height="12" rx="3"/><rect x="43" y="6" width="6" height="12" rx="3"/></g><g fill="#9ec5e0"><rect x="15" y="33" width="8" height="7" rx="2"/><rect x="28" y="33" width="8" height="7" rx="2"/><rect x="41" y="33" width="8" height="7" rx="2"/><rect x="15" y="45" width="8" height="7" rx="2"/><rect x="28" y="45" width="8" height="7" rx="2"/></g></svg>` },
  { id:'cart', name:'Shopping cart', cat:'Contact', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="none" stroke="#17324d" stroke-width="4" stroke-linejoin="round" d="M4 8h8l8 30h30l6-22H16"/><circle cx="24" cy="52" r="5" fill="#2f6b9a"/><circle cx="46" cy="52" r="5" fill="#2f6b9a"/></svg>` },

  /* ------------------------------------------------------------ Nature */
  { id:'leaf', name:'Leaf', cat:'Nature', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#16a34a" d="M54 8C28 8 12 22 12 42c0 5 1 9 3 13l-6 6 4 4 6-6c4 2 8 3 13 3 20 0 30-16 30-42 0-6-3-12-8-12z"/><path stroke="#065f46" stroke-width="2.5" fill="none" d="M50 14C36 26 26 38 18 56"/></svg>` },
  { id:'tree', name:'Tree', cat:'Nature', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#15803d" d="M32 4 12 32h9L6 54h52L43 32h9z"/><rect x="28" y="52" width="8" height="10" fill="#78350f"/></svg>` },
  { id:'sun', name:'Sun', cat:'Nature', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="14" fill="#f5b301"/><g stroke="#f5b301" stroke-width="4" stroke-linecap="round"><path d="M32 2v10M32 52v10M2 32h10M52 32h10M11 11l7 7M46 46l7 7M53 11l-7 7M18 46l-7 7"/></g></svg>` },
  { id:'moon', name:'Moon', cat:'Nature', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#17324d" d="M40 4a28 28 0 1 0 20 40A30 30 0 0 1 40 4z"/><g fill="#f5b301"><circle cx="16" cy="14" r="3"/><circle cx="27" cy="7" r="2"/></g></svg>` },
  { id:'cloud', name:'Cloud', cat:'Nature', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#9ec5e0" d="M18 48a14 14 0 0 1-1-28 17 17 0 0 1 32 4 12 12 0 0 1-2 24z"/></svg>` },
  { id:'flower', name:'Flower', cat:'Nature', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="#ec4899"><circle cx="32" cy="14" r="10"/><circle cx="32" cy="40" r="10"/><circle cx="19" cy="27" r="10"/><circle cx="45" cy="27" r="10"/></g><circle cx="32" cy="27" r="7" fill="#f5b301"/><path stroke="#15803d" stroke-width="4" fill="none" d="M32 40v20"/></svg>` },
  { id:'mountain', name:'Mountains', cat:'Nature', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M2 54 24 18l14 22 8-11 16 25z"/><path fill="#e3edf5" d="M24 18l7 11h-14zM46 29l5 7h-10z"/></svg>` },
  { id:'wave', name:'Waves', cat:'Nature', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#2f6b9a" stroke-width="5" stroke-linecap="round"><path d="M4 24c6-7 12-7 18 0s12 7 18 0 12-7 18 0"/><path d="M4 38c6-7 12-7 18 0s12 7 18 0 12-7 18 0"/><path d="M4 52c6-7 12-7 18 0s12 7 18 0 12-7 18 0"/></g></svg>` },

  /* -------------------------------------------------------- Food & drink */
  { id:'coffee', name:'Coffee', cat:'Food & drink', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#78350f" d="M8 20h38v20a14 14 0 0 1-14 14H22A14 14 0 0 1 8 40z"/><path fill="none" stroke="#78350f" stroke-width="5" d="M46 26h6a7 7 0 0 1 0 14h-6"/><g stroke="#a16207" stroke-width="3" stroke-linecap="round"><path d="M20 14c0-4 4-4 4-8M32 14c0-4 4-4 4-8"/></g></svg>` },
  { id:'cake', name:'Cake', cat:'Food & drink', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="30" width="48" height="26" rx="4" fill="#f472b6"/><rect x="8" y="30" width="48" height="8" fill="#fbcfe8"/><rect x="30" y="12" width="4" height="14" fill="#facc15"/><circle cx="32" cy="9" r="4" fill="#f97316"/></svg>` },
  { id:'pizza', name:'Pizza', cat:'Food & drink', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#f5b301" d="M32 4 60 56H4z"/><path fill="#fde68a" d="M32 14 51 50H13z"/><g fill="#dc2626"><circle cx="32" cy="28" r="4"/><circle cx="24" cy="42" r="4"/><circle cx="40" cy="42" r="4"/></g></svg>` },
  { id:'burger', name:'Burger', cat:'Food & drink', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#d97706" d="M6 26a26 14 0 0 1 52 0z"/><rect x="6" y="28" width="52" height="7" rx="3" fill="#15803d"/><rect x="6" y="35" width="52" height="8" rx="3" fill="#78350f"/><path fill="#d97706" d="M6 45h52a12 12 0 0 1-12 10H18A12 12 0 0 1 6 45z"/></svg>` },
  { id:'icecream', name:'Ice cream', cat:'Food & drink', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="18" r="13" fill="#f472b6"/><circle cx="21" cy="28" r="10" fill="#a5f3fc"/><circle cx="43" cy="28" r="10" fill="#fde68a"/><path fill="#d97706" d="M14 34h36L32 62z"/></svg>` },
  { id:'wine', name:'Wine', cat:'Food & drink', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#be123c" d="M18 6h28l-3 20a11 11 0 0 1-22 0z"/><path fill="none" stroke="#17324d" stroke-width="4" d="M32 37v17M22 58h20"/></svg>` },
  { id:'bread', name:'Bakery', cat:'Food & drink', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#d97706" d="M8 26a12 12 0 0 1 12-12h24a12 12 0 0 1 12 12v20a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z"/><g stroke="#78350f" stroke-width="3" stroke-linecap="round"><path d="M22 24v18M32 24v18M42 24v18"/></g></svg>` },
  { id:'apple', name:'Apple', cat:'Food & drink', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#dc2626" d="M32 18c-6-6-24-4-24 14 0 16 12 28 18 28 3 0 4-2 6-2s3 2 6 2c6 0 18-12 18-28 0-18-18-20-24-14z"/><path fill="#15803d" d="M32 18c0-8 4-12 10-14 0 8-4 12-10 14z"/></svg>` },

  /* -------------------------------------------------------- Celebration */
  { id:'balloon', name:'Balloon', cat:'Celebration', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="32" cy="24" rx="18" ry="22" fill="#dc2626"/><path fill="#991b1b" d="M28 45h8l-4 6z"/><path fill="none" stroke="#17324d" stroke-width="3" d="M32 51c6 4-6 6 0 11"/></svg>` },
  { id:'gift', name:'Gift', cat:'Celebration', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="22" width="52" height="12" fill="#2f6b9a"/><rect x="10" y="34" width="44" height="24" fill="#17324d"/><rect x="27" y="22" width="10" height="36" fill="#f5b301"/><path fill="none" stroke="#f5b301" stroke-width="5" d="M32 22c-10-14-20-2 0 0 20-2 10-14 0 0z"/></svg>` },
  { id:'party', name:'Party popper', cat:'Celebration', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#f5b301" d="M6 58 24 22l18 18z"/><g fill="#dc2626"><circle cx="44" cy="12" r="4"/><circle cx="56" cy="24" r="4"/></g><g fill="#2f6b9a"><circle cx="54" cy="8" r="3"/><circle cx="36" cy="6" r="3"/><circle cx="60" cy="40" r="3"/></g></svg>` },
  { id:'cheers', name:'Cheers', cat:'Celebration', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#f5b301" d="M6 8h20l-4 18a6 6 0 0 1-12 0z"/><path fill="#f5b301" d="M38 8h20l-4 18a6 6 0 0 1-12 0z"/><g stroke="#17324d" stroke-width="4" fill="none" stroke-linecap="round"><path d="M16 32v22M10 56h12M48 32v22M42 56h12"/></g></svg>` },
  { id:'ring', name:'Wedding', cat:'Celebration', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="40" r="17" fill="none" stroke="#f5b301" stroke-width="6"/><circle cx="42" cy="40" r="17" fill="none" stroke="#9ec5e0" stroke-width="6"/></svg>` },
  { id:'heart', name:'Heart', cat:'Celebration', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#dc2626" d="M32 58S4 40 4 22C4 12 12 5 21 5c5 0 9 2 11 6 2-4 6-6 11-6 9 0 17 7 17 17 0 18-28 36-28 36z"/></svg>` },
  { id:'sparkle', name:'Sparkle', cat:'Celebration', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#f5b301" d="M32 2c2 16 12 26 28 30-16 4-26 14-28 30-2-16-12-26-28-30 16-4 26-14 28-30z"/></svg>` },

  /* ------------------------------------------------------------- Sports */
  { id:'trophy', name:'Trophy', cat:'Sports', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#f5b301" d="M16 6h32v14a16 16 0 0 1-32 0z"/><path fill="none" stroke="#f5b301" stroke-width="4" d="M16 10H6v6c0 6 5 10 10 10M48 10h10v6c0 6-5 10-10 10"/><rect x="28" y="36" width="8" height="12" fill="#b45309"/><rect x="18" y="48" width="28" height="8" rx="2" fill="#b45309"/></svg>` },
  { id:'soccer', name:'Football', cat:'Sports', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="27" fill="#fff" stroke="#17324d" stroke-width="4"/><path fill="#17324d" d="M32 16l11 8-4 13H25l-4-13z"/><g fill="#17324d"><path d="M32 5l8 6-8 5-8-5zM7 34l7-8 6 10-4 8zM57 34l-7-8-6 10 4 8zM22 56l3-8h14l3 8z"/></g></svg>` },
  { id:'basketball', name:'Basketball', cat:'Sports', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="27" fill="#ea580c"/><g fill="none" stroke="#7c2d12" stroke-width="3"><path d="M5 32h54M32 5v54M12 12c12 10 12 30 0 40M52 12c-12 10-12 30 0 40"/></g></svg>` },
  { id:'dumbbell', name:'Fitness', cat:'Sports', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="28" width="24" height="8" fill="#6b7280"/><g fill="#17324d"><rect x="8" y="20" width="10" height="24" rx="3"/><rect x="46" y="20" width="10" height="24" rx="3"/></g><g fill="#2f6b9a"><rect x="2" y="26" width="6" height="12" rx="3"/><rect x="56" y="26" width="6" height="12" rx="3"/></g></svg>` },
  { id:'medal', name:'Medal', cat:'Sports', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M16 2h10l10 22H26zM48 2H38L28 24h10z"/><circle cx="32" cy="42" r="18" fill="#f5b301"/><circle cx="32" cy="42" r="11" fill="#fde68a"/></svg>` },
  { id:'bicycle', name:'Bicycle', cat:'Sports', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#17324d" stroke-width="4"><circle cx="14" cy="44" r="12"/><circle cx="50" cy="44" r="12"/><path d="M14 44l12-20h12l12 20M26 24h14"/></g><circle cx="42" cy="14" r="4" fill="#2f6b9a"/></svg>` },
  { id:'flag', name:'Flag', cat:'Sports', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path stroke="#17324d" stroke-width="5" d="M14 6v52"/><path fill="#dc2626" d="M18 8h36l-8 12 8 12H18z"/></svg>` },

  /* ------------------------------------------------------- Tech & media */
  { id:'rocket', name:'Rocket', cat:'Tech & media', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#e5e7eb" d="M32 2c10 8 16 20 16 32l-8 10H24l-8-10C16 22 22 10 32 2z"/><circle cx="32" cy="24" r="6" fill="#2f6b9a"/><path fill="#dc2626" d="M24 44l-10 8 6-18zM40 44l10 8-6-18zM26 46h12l-6 16z"/></svg>` },
  { id:'gear', name:'Settings', cat:'Tech & media', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#475569" d="M28 2h8l1 8 7 3 7-5 6 6-5 7 3 7 8 1v8l-8 1-3 7 5 7-6 6-7-5-7 3-1 8h-8l-1-8-7-3-7 5-6-6 5-7-3-7-8-1v-8l8-1 3-7-5-7 6-6 7 5 7-3z"/><circle cx="32" cy="32" r="9" fill="#e3edf5"/></svg>` },
  { id:'code', name:'Code', cat:'Tech & media', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#2f6b9a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20 6 32l14 12M44 20l14 12-14 12"/></g><path stroke="#17324d" stroke-width="5" stroke-linecap="round" d="M37 12 27 52"/></svg>` },
  { id:'camera', name:'Camera', cat:'Tech & media', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#17324d" d="M6 18h12l4-6h20l4 6h12a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4z"/><circle cx="32" cy="36" r="13" fill="#2f6b9a"/><circle cx="32" cy="36" r="6" fill="#e3edf5"/></svg>` },
  { id:'music', name:'Music', cat:'Tech & media', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#7c3aed" d="M24 46V10l28-6v34l-6 2V12l-16 4v34z"/><circle cx="18" cy="48" r="9" fill="#7c3aed"/><circle cx="46" cy="42" r="8" fill="#7c3aed"/></svg>` },
  { id:'monitor', name:'Screen', cat:'Tech & media', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="56" height="38" rx="4" fill="#17324d"/><rect x="9" y="13" width="46" height="28" fill="#9ec5e0"/><path fill="#17324d" d="M24 46h16l3 10H21z"/></svg>` },
  { id:'mobile', name:'Mobile', cat:'Tech & media', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="2" width="32" height="60" rx="6" fill="#17324d"/><rect x="20" y="10" width="24" height="40" fill="#9ec5e0"/><circle cx="32" cy="56" r="3" fill="#9ec5e0"/></svg>` },
  { id:'qr', name:'QR block', cat:'Tech & media', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="#17324d"><path d="M6 6h20v20H6zm5 5v10h10V11z"/><path d="M38 6h20v20H38zm5 5v10h10V11z"/><path d="M6 38h20v20H6zm5 5v10h10V43z"/><rect x="38" y="38" width="7" height="7"/><rect x="51" y="38" width="7" height="7"/><rect x="44" y="47" width="7" height="7"/><rect x="38" y="54" width="7" height="4"/><rect x="53" y="49" width="5" height="9"/></g></svg>` },

  /* ------------------------------------------------------------ Animals */
  { id:'paw', name:'Paw', cat:'Animals', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="#78350f"><ellipse cx="20" cy="18" rx="7" ry="9"/><ellipse cx="34" cy="13" rx="7" ry="9"/><ellipse cx="48" cy="20" rx="7" ry="9"/><ellipse cx="54" cy="36" rx="6" ry="8"/><path d="M32 30c9 0 18 9 18 17s-9 9-18 9-18-1-18-9 9-17 18-17z"/></g></svg>` },
  { id:'cat', name:'Cat', cat:'Animals', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#6b7280" d="M12 22 8 6l16 8h16l16-8-4 16z"/><ellipse cx="32" cy="38" rx="24" ry="20" fill="#9ca3af"/><g fill="#17324d"><circle cx="23" cy="34" r="3.5"/><circle cx="41" cy="34" r="3.5"/></g><path fill="#ec4899" d="M32 42l-4 4h8z"/></svg>` },
  { id:'bird', name:'Bird', cat:'Animals', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M6 40c0-14 12-24 26-24 10 0 18 4 26 12-6 2-8 6-8 10 0 8-8 16-20 16-14 0-24-6-24-14z"/><circle cx="42" cy="26" r="3" fill="#fff"/><path fill="#f5b301" d="M58 28h8l-8 6z"/></svg>` },
  { id:'fish', name:'Fish', cat:'Animals', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#0891b2" d="M4 32c10-14 26-16 40-8 6-6 12-8 18-8-4 6-4 12 0 16-4 6-8 10-18 8-14 8-30 6-40-8z"/><circle cx="16" cy="28" r="3" fill="#fff"/></svg>` },
  { id:'butterfly', name:'Butterfly', cat:'Animals', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#a21caf" d="M30 32C22 14 4 12 4 24s14 14 26 8zM34 32c8-18 26-20 26-8s-14 14-26 8z"/><path fill="#7c3aed" d="M30 32C22 50 6 54 6 44s12-14 24-12zM34 32c8 18 24 22 24 12s-12-14-24-12z"/><rect x="30" y="16" width="4" height="34" rx="2" fill="#17324d"/></svg>` },
  { id:'bone', name:'Pet bone', cat:'Animals', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#e5e7eb" stroke="#9ca3af" stroke-width="3" d="M14 20a8 8 0 1 1 6 12l24 0a8 8 0 1 1 6 12 8 8 0 1 1-12-4l-24 0a8 8 0 1 1-12-4 8 8 0 0 1 12-16z"/></svg>` },

  /* ------------------------------------------------------------ Symbols */
  { id:'star', name:'Star', cat:'Symbols', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#f5b301" d="M32 3 40 24l22 1-17 14 6 22-19-12-19 12 6-22L2 25l22-1z"/></svg>` },
  { id:'crown', name:'Crown', cat:'Symbols', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#f5b301" d="M4 18l12 12 16-20 16 20 12-12-6 34H10z"/><rect x="10" y="54" width="44" height="7" rx="2" fill="#b45309"/></svg>` },
  { id:'shield', name:'Shield', cat:'Symbols', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M32 3l24 8v18c0 16-10 27-24 33C18 56 8 45 8 29V11z"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M21 31l8 8 15-16"/></svg>` },
  { id:'check', name:'Tick', cat:'Symbols', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="28" fill="#15803d"/><path fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M18 33l10 10 19-21"/></svg>` },
  { id:'arrow', name:'Arrow', cat:'Symbols', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#17324d" d="M4 25h34V12l22 20-22 20V39H4z"/></svg>` },
  { id:'quote', name:'Quote marks', cat:'Symbols', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#9ec5e0" d="M6 40c0-16 8-26 20-30v8c-6 3-10 8-10 14h10v22H6zM36 40c0-16 8-26 20-30v8c-6 3-10 8-10 14h10v22H36z"/></svg>` },
  { id:'bolt', name:'Lightning', cat:'Symbols', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#f5b301" d="M38 2 12 36h14l-6 26 30-36H36z"/></svg>` },
  { id:'anchor', name:'Anchor', cat:'Symbols', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#17324d" stroke-width="5" stroke-linecap="round"><circle cx="32" cy="10" r="6"/><path d="M32 18v40M18 28h28M8 38c0 12 11 20 24 20s24-8 24-20"/></g></svg>` },

  /* ------------------------------------------------------------- Shapes */
  { id:'sh-circle', name:'Circle', cat:'Shapes', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="28" fill="#2f6b9a"/></svg>` },
  { id:'sh-triangle', name:'Triangle', cat:'Shapes', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M32 4 60 56H4z"/></svg>` },
  { id:'sh-hex', name:'Hexagon', cat:'Shapes', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M32 3l25 14.5v29L32 61 7 46.5v-29z"/></svg>` },
  { id:'sh-diamond', name:'Diamond', cat:'Shapes', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M32 2 62 32 32 62 2 32z"/></svg>` },
  { id:'sh-burst', name:'Starburst', cat:'Shapes', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#dc2626" d="M32 0l6 11 12-6-2 13 13-2-6 12 11 6-11 6 6 12-13-2 2 13-12-6-6 11-6-11-12 6 2-13-13 2 6-12L0 32l11-6-6-12 13 2-2-13 12 6z"/></svg>` },
  { id:'sh-blob', name:'Blob', cat:'Shapes', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#9ec5e0" d="M50 12c8 8 8 22 3 32s-19 16-29 11S6 36 9 24 20 4 31 4s13 2 19 8z"/></svg>` },
  { id:'sh-ribbon', name:'Ribbon', cat:'Shapes', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2f6b9a" d="M4 16h56v22H4z"/><path fill="#17324d" d="M4 38h10l-6 12-8-6zM60 38H50l6 12 8-6z"/></svg>` },
  { id:'sh-frame', name:'Ornate frame', cat:'Shapes', svg:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="52" height="52" fill="none" stroke="#17324d" stroke-width="3"/><rect x="11" y="11" width="42" height="42" fill="none" stroke="#2f6b9a" stroke-width="1.5"/><g fill="#f5b301"><circle cx="6" cy="6" r="3"/><circle cx="58" cy="6" r="3"/><circle cx="6" cy="58" r="3"/><circle cx="58" cy="58" r="3"/></g></svg>` }
];

/* ---------------------------------------------------------------- products */
/* w/h are in inches. bleed/safe in inches. */
const PRODUCTS = [
  {
    id:'bizcard', name:'Standard Business Card', icon:'💳',
    blurb:'3.5 × 2 in · 16pt matte · full colour',
    w:3.5, h:2, bleed:0.125, safe:0.125, corner:0.06,
    sides:['Front','Back'], surface:'#ffffff',
    mockup:null,
    price:{ base:19, tiers:[{q:100,u:0.19},{q:250,u:0.13},{q:500,u:0.09},{q:1000,u:0.07}] },
    stock:['16pt Matte','16pt Gloss','18pt Uncoated','Linen Textured']
  },
  {
    id:'flyer', name:'A5 Flyer / Leaflet', icon:'📄',
    blurb:'5.83 × 8.27 in · 130 gsm silk',
    w:5.83, h:8.27, bleed:0.118, safe:0.157, corner:0,
    sides:['Front','Back'], surface:'#ffffff',
    mockup:null,
    price:{ base:29, tiers:[{q:50,u:0.58},{q:100,u:0.41},{q:250,u:0.28},{q:500,u:0.21}] },
    stock:['130gsm Silk','170gsm Gloss','250gsm Uncoated']
  },
  {
    id:'tshirt', name:'Unisex T-Shirt', icon:'👕',
    blurb:'12 × 16 in print area · DTG',
    w:12, h:16, bleed:0, safe:0.4, corner:0,
    sides:['Front','Back'], surface:'transparent',
    mockup:'tshirt',
    garment:['#ffffff','#111827','#2f6b9a','#dc2626','#15803d','#f5b301','#9ca3af'],
    price:{ base:0, tiers:[{q:1,u:22},{q:10,u:16.5},{q:25,u:13.75},{q:50,u:11.4}] },
    stock:['180gsm Ringspun','220gsm Heavy','Tri-Blend']
  },
  {
    id:'mug', name:'11oz Ceramic Mug', icon:'☕',
    blurb:'8.5 × 3.5 in wrap · dye sublimation',
    w:8.5, h:3.5, bleed:0.1, safe:0.25, corner:0,
    sides:['Wrap'], surface:'#ffffff',
    mockup:'mug',
    price:{ base:0, tiers:[{q:1,u:14.5},{q:12,u:9.8},{q:36,u:7.9},{q:72,u:6.5}] },
    stock:['White Ceramic','Colour-Inside','Matte Black']
  },
  {
    id:'sign', name:'Yard Sign', icon:'🪧',
    blurb:'24 × 18 in · 4mm corrugated',
    w:24, h:18, bleed:0.25, safe:0.5, corner:0,
    sides:['Front','Back'], surface:'#ffffff',
    mockup:'sign',
    price:{ base:0, tiers:[{q:1,u:24},{q:5,u:17},{q:25,u:12.5},{q:100,u:9.25}] },
    stock:['4mm Coroplast','3mm PVC','Aluminium Composite']
  },
  {
    id:'banner', name:'Roll-Up Banner', icon:'🎌',
    blurb:'33 × 79 in · 440 gsm vinyl',
    w:33, h:79, bleed:0.4, safe:1.2, corner:0,
    sides:['Front'], surface:'#ffffff',
    mockup:'banner',
    price:{ base:0, tiers:[{q:1,u:89},{q:2,u:76},{q:5,u:64},{q:10,u:55}] },
    stock:['440gsm Vinyl','Polyester Fabric','Blockout Vinyl']
  }
];

/* ---------------------------------------------------------------- templates
   Coordinates are fractions of the print area (0..1) so one template
   definition scales to whatever product it's applied to.                    */
const TEMPLATES = [
  {
    id:'bc-modern', product:'bizcard', name:'Modern Split', tag:'Business card',
    sides:[
      { bg:'#ffffff', objects:[
        { type:'rect', x:0, y:0, w:0.38, h:1, fill:'#2f6b9a' },
        { type:'text', x:0.04, y:0.16, text:'AM', font:'Impact, sans-serif', size:0.30, fill:'#ffffff', align:'left' },
        { type:'text', x:0.04, y:0.62, text:'DESIGN STUDIO', font:'Inter, sans-serif', size:0.052, fill:'#cfe0ee', align:'left', spacing:2 },
        { type:'text', x:0.45, y:0.18, text:'Aarav Mehta', font:'Georgia, serif', size:0.135, fill:'#17324d', align:'left' },
        { type:'text', x:0.45, y:0.36, text:'Creative Director', font:'Inter, sans-serif', size:0.062, fill:'#6b7280', align:'left', spacing:1.5 },
        { type:'line', x:0.45, y:0.5, w:0.2, stroke:'#2f6b9a', sw:0.012 },
        { type:'text', x:0.45, y:0.58, text:'+91 98200 11223', font:'Inter, sans-serif', size:0.058, fill:'#374151', align:'left' },
        { type:'text', x:0.45, y:0.70, text:'hello@studio.example', font:'Inter, sans-serif', size:0.058, fill:'#374151', align:'left' },
        { type:'text', x:0.45, y:0.82, text:'studio.example', font:'Inter, sans-serif', size:0.058, fill:'#2f6b9a', align:'left' }
      ]},
      { bg:'#2f6b9a', objects:[
        { type:'text', x:0.5, y:0.36, text:'DESIGN', font:'Impact, sans-serif', size:0.17, fill:'#ffffff', align:'center', spacing:6 },
        { type:'text', x:0.5, y:0.57, text:'S T U D I O', font:'Inter, sans-serif', size:0.07, fill:'#cfe0ee', align:'center', spacing:4 }
      ]}
    ]
  },
  {
    id:'bc-minimal', product:'bizcard', name:'Minimal Serif', tag:'Business card',
    sides:[
      { bg:'#f8f7f4', objects:[
        { type:'text', x:0.5, y:0.26, text:'ELENA  ROSSI', font:'Georgia, serif', size:0.125, fill:'#1f2937', align:'center', spacing:3 },
        { type:'line', x:0.35, y:0.46, w:0.3, stroke:'#b45309', sw:0.008 },
        { type:'text', x:0.5, y:0.53, text:'ARCHITECT  ·  RIBA', font:'Inter, sans-serif', size:0.052, fill:'#78716c', align:'center', spacing:3 },
        { type:'text', x:0.5, y:0.74, text:'+44 7700 900 812   ·   elena@studio.example', font:'Inter, sans-serif', size:0.048, fill:'#57534e', align:'center' }
      ]},
      { bg:'#1c1917', objects:[
        { type:'text', x:0.5, y:0.42, text:'ER', font:'Georgia, serif', size:0.3, fill:'#e7e5e4', align:'center' },
        { type:'text', x:0.5, y:0.72, text:'studio-rossi.example', font:'Inter, sans-serif', size:0.05, fill:'#a8a29e', align:'center', spacing:2 }
      ]}
    ]
  },
  {
    id:'bc-bold', product:'bizcard', name:'Bold Block', tag:'Business card',
    sides:[
      { bg:'#17324d', objects:[
        { type:'rect', x:0, y:0.74, w:1, h:0.26, fill:'#f5b301' },
        { type:'text', x:0.06, y:0.18, text:'MARCUS', font:'Impact, sans-serif', size:0.19, fill:'#ffffff', align:'left' },
        { type:'text', x:0.06, y:0.40, text:'HOLT', font:'Impact, sans-serif', size:0.19, fill:'#f5b301', align:'left' },
        { type:'text', x:0.06, y:0.79, text:'PHOTOGRAPHY  ·  BOOKINGS  +1 415 555 0132', font:'Inter, sans-serif', size:0.046, fill:'#17324d', align:'left', spacing:1 }
      ]},
      { bg:'#f5b301', objects:[
        { type:'text', x:0.5, y:0.40, text:'M H', font:'Impact, sans-serif', size:0.26, fill:'#17324d', align:'center', spacing:6 },
        { type:'text', x:0.5, y:0.68, text:'marcusholt.example', font:'Inter, sans-serif', size:0.055, fill:'#78350f', align:'center', spacing:2 }
      ]}
    ]
  },
  {
    id:'fl-sale', product:'flyer', name:'Big Sale', tag:'Flyer',
    sides:[
      { bg:'#dc2626', objects:[
        { type:'rect', x:0.06, y:0.06, w:0.88, h:0.88, fill:'none', stroke:'#fecaca', sw:0.006 },
        { type:'text', x:0.5, y:0.14, text:'WEEKEND ONLY', font:'Inter, sans-serif', size:0.038, fill:'#fecaca', align:'center', spacing:5 },
        { type:'text', x:0.5, y:0.22, text:'MEGA', font:'Impact, sans-serif', size:0.14, fill:'#ffffff', align:'center', spacing:3 },
        { type:'text', x:0.5, y:0.35, text:'SALE', font:'Impact, sans-serif', size:0.20, fill:'#fbbf24', align:'center', spacing:3 },
        { type:'text', x:0.5, y:0.53, text:'UP TO 60% OFF', font:'Inter, sans-serif', size:0.055, fill:'#ffffff', align:'center', spacing:2 },
        { type:'rect', x:0.22, y:0.62, w:0.56, h:0.09, fill:'#17324d' },
        { type:'text', x:0.5, y:0.645, text:'CODE:  WEEKEND60', font:'Inter, sans-serif', size:0.042, fill:'#fbbf24', align:'center', spacing:3 },
        { type:'text', x:0.5, y:0.80, text:'42 High Street  ·  Mon–Sat 9–7', font:'Inter, sans-serif', size:0.032, fill:'#fecaca', align:'center' },
        { type:'text', x:0.5, y:0.86, text:'shop.example', font:'Inter, sans-serif', size:0.036, fill:'#ffffff', align:'center', spacing:2 }
      ]},
      { bg:'#17324d', objects:[
        { type:'text', x:0.5, y:0.42, text:'TERMS APPLY', font:'Inter, sans-serif', size:0.05, fill:'#9ca3af', align:'center', spacing:4 }
      ]}
    ]
  },
  {
    id:'fl-event', product:'flyer', name:'Event Night', tag:'Flyer',
    sides:[
      { bg:'#0f172a', objects:[
        { type:'circle', x:0.5, y:0.3, r:0.3, fill:'#1e3a8a' },
        { type:'text', x:0.5, y:0.12, text:'SATURDAY  ·  22 NOV', font:'Inter, sans-serif', size:0.033, fill:'#93c5fd', align:'center', spacing:5 },
        { type:'text', x:0.5, y:0.24, text:'MIDNIGHT', font:'Georgia, serif', size:0.115, fill:'#ffffff', align:'center', spacing:2 },
        { type:'text', x:0.5, y:0.37, text:'SESSIONS', font:'Georgia, serif', size:0.115, fill:'#38bdf8', align:'center', spacing:2 },
        { type:'line', x:0.3, y:0.55, w:0.4, stroke:'#38bdf8', sw:0.005 },
        { type:'text', x:0.5, y:0.60, text:'LIVE SET  ·  DJ NOVA  ·  KAI B', font:'Inter, sans-serif', size:0.036, fill:'#cbd5e1', align:'center', spacing:2 },
        { type:'text', x:0.5, y:0.80, text:'THE WAREHOUSE  ·  DOORS 10PM', font:'Inter, sans-serif', size:0.03, fill:'#64748b', align:'center', spacing:3 }
      ]},
      { bg:'#0f172a', objects:[
        { type:'text', x:0.5, y:0.45, text:'TICKETS', font:'Inter, sans-serif', size:0.06, fill:'#38bdf8', align:'center', spacing:6 },
        { type:'text', x:0.5, y:0.54, text:'midnight.example', font:'Inter, sans-serif', size:0.04, fill:'#cbd5e1', align:'center' }
      ]}
    ]
  },
  {
    id:'ts-team', product:'tshirt', name:'Team Print', tag:'T-Shirt',
    sides:[
      { bg:null, objects:[
        { type:'text', x:0.5, y:0.22, text:'NORTHSIDE', font:'Impact, sans-serif', size:0.13, fill:'#17324d', align:'center', spacing:4 },
        { type:'text', x:0.5, y:0.36, text:'ROVERS', font:'Impact, sans-serif', size:0.19, fill:'#dc2626', align:'center', spacing:4 },
        { type:'clip', x:0.36, y:0.52, w:0.28, clip:'trophy' },
        { type:'text', x:0.5, y:0.84, text:'EST. 1994', font:'Inter, sans-serif', size:0.05, fill:'#374151', align:'center', spacing:6 }
      ]},
      { bg:null, objects:[
        { type:'text', x:0.5, y:0.3, text:'10', font:'Impact, sans-serif', size:0.4, fill:'#17324d', align:'center' }
      ]}
    ]
  },
  {
    id:'mug-quote', product:'mug', name:'Morning Quote', tag:'Mug',
    sides:[
      { bg:'#ffffff', objects:[
        { type:'clip', x:0.08, y:0.18, w:0.16, clip:'coffee' },
        { type:'text', x:0.58, y:0.24, text:'BUT FIRST,', font:'Inter, sans-serif', size:0.11, fill:'#78350f', align:'center', spacing:4 },
        { type:'text', x:0.58, y:0.45, text:'COFFEE', font:'Impact, sans-serif', size:0.26, fill:'#17324d', align:'center', spacing:6 },
        { type:'line', x:0.42, y:0.80, w:0.32, stroke:'#a16207', sw:0.02 }
      ]}
    ]
  },
  {
    id:'sign-open', product:'sign', name:'Now Open', tag:'Yard sign',
    sides:[
      { bg:'#15803d', objects:[
        { type:'rect', x:0.04, y:0.06, w:0.92, h:0.88, fill:'none', stroke:'#bbf7d0', sw:0.01 },
        { type:'text', x:0.5, y:0.18, text:'NOW', font:'Impact, sans-serif', size:0.22, fill:'#ffffff', align:'center', spacing:6 },
        { type:'text', x:0.5, y:0.42, text:'OPEN', font:'Impact, sans-serif', size:0.28, fill:'#fbbf24', align:'center', spacing:6 },
        { type:'text', x:0.5, y:0.74, text:'Mon–Sun  ·  8am – 9pm  ·  (555) 019-8823', font:'Inter, sans-serif', size:0.058, fill:'#dcfce7', align:'center' }
      ]},
      { bg:'#15803d', objects:[
        { type:'text', x:0.5, y:0.42, text:'THANK YOU', font:'Impact, sans-serif', size:0.15, fill:'#ffffff', align:'center', spacing:4 }
      ]}
    ]
  },
  {
    id:'ban-launch', product:'banner', name:'Product Launch', tag:'Roll-up',
    sides:[
      { bg:'#ffffff', objects:[
        { type:'rect', x:0, y:0, w:1, h:0.22, fill:'#2f6b9a' },
        { type:'text', x:0.5, y:0.07, text:'INTRODUCING', font:'Inter, sans-serif', size:0.028, fill:'#cfe0ee', align:'center', spacing:8 },
        { type:'text', x:0.5, y:0.12, text:'AURORA  X', font:'Impact, sans-serif', size:0.055, fill:'#ffffff', align:'center', spacing:3 },
        { type:'clip', x:0.3, y:0.30, w:0.4, clip:'rocket' },
        { type:'text', x:0.5, y:0.55, text:'Ship faster.', font:'Georgia, serif', size:0.055, fill:'#17324d', align:'center' },
        { type:'text', x:0.5, y:0.62, text:'Print smarter.', font:'Georgia, serif', size:0.055, fill:'#2f6b9a', align:'center' },
        { type:'line', x:0.35, y:0.71, w:0.3, stroke:'#d7dee5', sw:0.004 },
        { type:'text', x:0.5, y:0.76, text:'Live demo at Stand 42', font:'Inter, sans-serif', size:0.028, fill:'#6b7280', align:'center', spacing:2 },
        { type:'rect', x:0, y:0.92, w:1, h:0.08, fill:'#17324d' },
        { type:'text', x:0.5, y:0.945, text:'aurora.example', font:'Inter, sans-serif', size:0.03, fill:'#ffffff', align:'center', spacing:4 }
      ]}
    ]
  }
];

/* -------------------------------------------------------- sample "my files"
   Simple generated raster images so the Uploads tab isn't empty. */
const SAMPLE_UPLOADS = [
  { name:'logo-mark.png',   kind:'gradient', c1:'#2f6b9a', c2:'#17324d', label:'AM' },
  { name:'team-photo.jpg',  kind:'photo',    c1:'#f5b301', c2:'#dc2626' },
  { name:'texture-01.jpg',  kind:'photo',    c1:'#0f766e', c2:'#17324d' },
  { name:'signature.png',   kind:'gradient', c1:'#17324d', c2:'#6b7280', label:'✒' }
];


/* ==================== engine.js ==================== */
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


/* ==================== config.js ==================== */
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




/* ==================== admin.js ==================== */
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

  window.NBPS = window.NBPS || {}; window.NBPS.bootAdmin = init;
  if (!window.NBPS_BOOT) document.addEventListener('DOMContentLoaded', init);
})();


/* ==================== namespace ==================== */
window.NBPS = window.NBPS || {};
try { window.NBPS.StudioConfig = StudioConfig; } catch (e) {}
try { window.NBPS.PRODUCTS = PRODUCTS; } catch (e) {}
try { window.NBPS.TEMPLATES = TEMPLATES; } catch (e) {}
try { window.NBPS.CLIPART = CLIPART; } catch (e) {}
try { window.NBPS.FONTS = FONTS; } catch (e) {}
try { window.NBPS.SWATCHES = SWATCHES; } catch (e) {}
})();