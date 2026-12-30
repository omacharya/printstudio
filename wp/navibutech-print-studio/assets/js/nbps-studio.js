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




/* ==================== app.js ==================== */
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

window.NBPS = window.NBPS || {}; window.NBPS.bootStudio = boot;
if (!window.NBPS_BOOT) document.addEventListener('DOMContentLoaded', boot);


/* ==================== studio-boot.js ==================== */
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
      location.href = (window.NBPS_ADMIN_URL || 'admin.html') + '#templates';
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
  window.NBPS = window.NBPS || {}; window.NBPS.bootStudioConfig = init;
  if (!window.NBPS_BOOT) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => setTimeout(init, 40));
    } else { setTimeout(init, 40); }
  }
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