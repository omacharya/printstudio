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
