/* ===== EDIT YOUR COMPANY DETAILS HERE ===== */
const SITE = {
  phone: '+971 4 000 0000',          // replace with real number
  whatsapp: '97140000000',           // digits only
  email: 'sales@moduledecor.ae',
  address: 'Industrial Area 15, Dubai, United Arab Emirates',
  hours: 'Sun – Thu: 8:00 – 18:00 · Sat: 9:00 – 14:00',
  linkedin: '#', instagram: '#', facebook: '#',
  // Paste a form service URL (e.g. from Formspree) to receive forms and files directly.
  // While empty, forms open the visitor's email app.
  formEndpoint: '',
  // Shows each photo's file name under it (product pages and gallery) so you know which file to replace.
  // Set to false before the site goes live.
  showPhotoNames: true
};
/* Real, approved client reviews only. The section stays hidden while this list is empty. */
const REVIEWS = [
  // ['What the client said', 'Client name', 'Job title, Company'],
];
const STATS = [['15+','Years of Fabrication'],['12,000+','Cases Delivered'],['40+','Countries Shipped'],['99%','On-Time Delivery']];
/* Site photos live in public/images/site/, materials/ . Product photos: products/ . Gallery photos: src/gallery/ */
/* the single-file HTML build supplies its photos through globalThis.__ASSETS */
const A = p => (globalThis.__ASSETS && globalThis.__ASSETS[p]) || p;
const toPublicUrl = p => {
  if (globalThis.__ASSETS && globalThis.__ASSETS[p]) return globalThis.__ASSETS[p];
  if (/^(https?:|data:|blob:|\/)/.test(p)) return p;
  return new URL(p.replace(/^\.?\//, ''), document.baseURI).pathname;
};
const IMG = n => toPublicUrl(`images/${n}.jpg`);

/* PRODUCT PHOTOS: 8 per product in public/images/products/ named <slug>-1.jpg ... <slug>-8.jpg
   (-1 is the main photo, also used on the home page). Replace a file, keeping its name, to change a photo. */
const PHOTOS_PER_PRODUCT = 8;
const fname = name => SITE.showPhotoNames ? `<span class="fname">${name}</span>` : '';
const PIMG = (p, n = 1) => toPublicUrl(`images/products/${p.slug}-${n}.jpg`);
const SPEC = {panel:'7–12mm Birch Ply / ABS', extrusion:'Anodised Aluminium', foam:'PE / EVA CNC-cut', lead:'1–4 weeks'};
/* P(name, slug, category label, short description, optional spec overrides) */
const P = (name, slug, tag, sub, spec = {}) => ({name, slug, tag, sub, spec: {...SPEC, ...spec}});
const PRODUCTS = [
  P('Cable Cases','cable-cases','Cables','Organised cases for cable looms, snakes and accessories.'),
  P('19&quot; Racks','19-racks','Racks','Shock-mounted and standard 19&quot; rack cases.'),
  P('LED Screens and TV Cases','led-screens-and-tv-cases','Screens','Transport cases for LED panels, TVs and monitors.'),
  P('Medical Equipment Cases','medical-equipment-cases','Medical','Safe transport for diagnostic and medical devices.'),
  P('Datastations and Production Cases','datastations-and-production-cases','Production','Mobile workstations and production cases for crews on the move.'),
  P('Utility Drawer / Tool Cases','utility-drawer-tool-cases','Utility','Drawer and tool cases for service kits and workshop gear.'),
  P('DJ Mixers, Controller Cases','dj-mixers-controller-cases','Audio','Cases for DJ mixers, controllers and audio desks.'),
  P('Custom Cases','custom-cases','Custom','Cases engineered around your exact dimensions.'),
  P('Plastic Cases and Foam Inserts','plastic-cases-and-foam-inserts','Foam','Plastic cases with CNC-cut foam inserts made to your equipment.')
];
const plain = t => t.replace(/&quot;/g, '"');

const PATHS = {
  box:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', moon:'<path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', tool:'<path d="M14 6a4 4 0 005 5L10 20a2.800 2.800 0 01-4-4l9-9"/>',
  chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>', layers:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  award:'<circle cx="12" cy="9" r="6"/><path d="M9 14l-1 7 4-2 4 2-1-7"/>', phone:'<path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', chat:'<path d="M4 20l1.500-4.500A8 8 0 118.500 18.500z"/>',
  pin:'<path d="M12 21s-7-6-7-12a7 7 0 0114 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.500"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  up:'<path d="M7 18a4.500 4.500 0 010-9 6 6 0 0111 1 4 4 0 010 8M12 20v-8m-3 3l3-3 3 3"/>',
  music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  wave:'<circle cx="12" cy="12" r="2"/><path d="M8 8a6 6 0 000 8M16 8a6 6 0 010 8M5 5a10 10 0 000 14M19 5a10 10 0 010 14"/>',
  plus:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>', plane:'<path d="M21 3L3 11l7 3 3 7zM10 14l11-11"/>',
  factory:'<path d="M3 21V9l6 4V9l6 4V4h6v17z"/>', flask:'<path d="M9 3h6M10 3v6l-6 11h16L14 9V3"/>',
  fuel:'<path d="M4 21V4h10v17M4 10h10M14 8h3l2 3v8h-3v-5"/>', gov:'<path d="M3 21h18M5 10v8M10 10v8M14 10v8M19 10v8M3 8l9-5 9 5z"/>',
  truck:'<path d="M2 6h12v11H2zM14 10h5l3 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  speaker:'<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="14" r="3"/><path d="M12 7h.01"/>',
  ticket:'<path d="M3 9V7a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 6v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-6zM14 5v14"/>',
  monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  pulse:'<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  star:'<path d="M4 20l5-12 7 7zM14 4v3M19 9h2M17 6l2-2"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${PATHS[n]}</svg>`;
const logo = () => `<a class="logo" href="#/"><i>${icon('box')}</i><span>MODULE<b>DECOR</b></span></a>`;
const head = (eye, title, lead='') => `<p class="eyebrow">${eye}</p><h2>${title}</h2>${lead?`<p class="lead">${lead}</p>`:''}`;
const banner = (title, sub, img) => `<div class="banner" style="--img:url('${IMG(img).replace(/'/g, '%27')}')"><div class="wrap"><div class="crumb"><a href="#/">Home</a> › ${title}</div><h1>${title}</h1><p>${sub}</p></div></div>`;
/* --img is resolved relative to styles.css, so build absolute URLs */
const tile = (p) => `<a class="tile" href="#/products/${p.slug}"><img src="${PIMG(p)}" alt="${p.name}"><span>${p.name}</span></a>`;
const cards = (list, cls) => `<div class="grid ${cls}">${list.map(([i,t,d])=>`<article class="card"><div class="badge">${icon(i)}</div><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>`;
const stats = () => `<div class="stats"><div class="wrap">${STATS.map(([n,l])=>`<div><b>${n}</b><span>${l}</span></div>`).join('')}</div></div>`;
/* social icons: Font Awesome Free brand icons (license comment is kept inside each) */
const BRANDS = {"linkedin": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\"><!--! Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2024 Fonticons, Inc. --><path d=\"M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z\"/></svg>", "instagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\"><!--! Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2024 Fonticons, Inc. --><path d=\"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z\"/></svg>", "facebook": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 512\"><!--! Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2024 Fonticons, Inc. --><path d=\"M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z\"/></svg>"};
const socials = () => `<div class="social">${[['linkedin','LinkedIn'],['instagram','Instagram'],['facebook','Facebook']].map(([k,l])=>`<a class="${k}" href="${SITE[k]}" ${SITE[k]==='#'?'onclick="return false"':'target="_blank" rel="noopener"'} aria-label="${l}" title="${l}">${BRANDS[k]}</a>`).join('')}</div>`;

function quoteForm(selected){
  return `<form class="form" data-subject="Quote request">
  <label>Full Name *<input name="Name" required placeholder="John Smith"></label>
  <label>Email *<input name="Email" type="email" required placeholder="you@company.com"></label>
  <label>Phone<input name="Phone" type="tel" placeholder="+971 …"></label>
  <label>Company<input name="Company" placeholder="Company name"></label>
  <label>Product Category<select name="Product">${PRODUCTS.map(p=>`<option${p.name===selected?' selected':''}>${p.name}</option>`).join('')}</select></label>
  <label>Quantity<input name="Quantity" type="number" min="1" placeholder="e.g. 4"></label>
  <label>Dimensions (mm)<input name="Dimensions" placeholder="L × W × H"></label>
  <label>Preferred Delivery Date<input name="Delivery date" type="date"></label>
  <label class="full">Special Requirements<textarea name="Requirements" placeholder="Tell us about your equipment, transport conditions, branding…"></textarea></label>
  <div class="full">Upload Equipment Photos / CAD / PDF<label class="upload">${icon('up')}<span>Drag &amp; drop files here, or click to browse</span><input type="file" name="attachment" multiple></label></div>
  <button class="btn full">Submit Quote Request</button><p class="note full" role="status"></p></form>`;
}

/* GALLERY: drop photos into src/gallery/ , no code changes needed.
   Name them <category>_<anything>.jpg  e.g.  workshop_05.jpg , foam-inserts_new-job.jpg
   The part before the first underscore becomes the filter button (hyphens become spaces). */
const GALLERY_FILES = import.meta.glob('./gallery/*.{jpg,jpeg,png,webp,avif}', {eager:true, query:'?url', import:'default'});
const GALLERY_PAGE = 12;   // photos shown at first, and added by each "Load more" click
const titleCase = t => t.replace(/-/g,' ').replace(/\b\w/g, c => c.toUpperCase());
const GALLERY = Object.keys(GALLERY_FILES).sort().map(path => {
  const file = path.split('/').pop(), cat = titleCase(file.split('_')[0]);
  return {src: GALLERY_FILES[path], cat, file};
});
function galleryHTML(){
  const cats = ['All', ...new Set(GALLERY.map(g => g.cat))];
  return `<section><div class="wrap"><div class="filters">${cats.map((c,i)=>`<button class="${i?'':'on'}" data-filter="${c}">${c}</button>`).join('')}</div>
  <div class="masonry" id="gal">${GALLERY.map((g,i)=>`<figure data-cat="${g.cat}" data-i="${i}"><img src="${g.src}" alt="${g.cat}" loading="eager" decoding="async"><figcaption>${g.cat}</figcaption>${fname(g.file)}</figure>`).join('')}</div>
  <p class="center" style="margin-top:36px"><button class="btn" id="more">Load more photos</button></p></div></section>`;
}
let galFilter = 'All', galShown = GALLERY_PAGE;
function applyGallery(){
  const all = galFilter === 'All'; let left = 0;
  $$('#gal figure').forEach(f => {
    const match = all || f.dataset.cat === galFilter, within = !all || +f.dataset.i < galShown;
    f.hidden = !(match && within);
    if(all && !within) left++;
  });
  const more = $('#more'); if(more) more.hidden = !(all && left);
}

const PAGES = {
  '': () => `
  <div class="hero"><img class="hero-img" src="${IMG('site/hero')}" alt="" fetchpriority="high"><div class="hero-shade"></div><div class="wrap"><div class="in"><p class="eyebrow">Module Decor LLC · United Arab Emirates</p><h1>Custom Flight Cases Engineered for <span>Maximum Protection</span></h1><p>Module Decor LLC designs and manufactures premium custom flight cases for professional audio, broadcast, medical, military, industrial, and commercial equipment. Built for durability. Designed for performance.</p><div class="row"><a class="btn" href="#/quote">Request a Quote →</a><a class="btn ghost" href="#/products">View Products</a></div></div></div></div>
  ${stats()}
  <section><div class="wrap">${head('Why choose us','Precision engineering that protects<br>what matters','From the first measurement to final dispatch, every case is built to a standard you can rely on.')}
  ${cards([['tool','Custom Built','Every case engineered around your exact equipment dimensions and workflow.'],['chip','CNC Precision Manufacturing','Computer-controlled cutting for repeatable, tight-tolerance fabrication.'],['shield','Premium Hardware','Butterfly latches, ball corners and recessed handles from trusted suppliers.'],['tool','Heavy-Duty Construction','9mm birch ply, riveted aluminium extrusions built to survive touring life.'],['layers','Custom Foam Interiors','CNC-routed PE and EVA foam that cradles gear with a perfect fit.'],['globe','Worldwide Shipping','Export-ready crates delivered to venues and sites across the globe.']],'why')}</div></section>
  <section class="alt"><div class="wrap">${head('Product categories','A case for every application','Explore our full range of protective transport solutions.')}<div class="grid g3">${PRODUCTS.map(tile).join('')}</div></div></section>
  <section><div class="wrap">${head('Industries served','Trusted across demanding sectors')}<div class="grid g6">${[['ticket','Live Events'],['monitor','Audio Visual'],['wave','Broadcast'],['pulse','Medical'],['shield','Military'],['plane','Aerospace'],['factory','Industrial'],['flask','Scientific'],['music','Entertainment'],['fuel','Oil &amp; Gas'],['gov','Government'],['truck','Logistics']].map(([i,t])=>`<div class="card ind">${icon(i)}${t}</div>`).join('')}</div></div></section>
  <section class="process"><div class="wrap">${head('Manufacturing process','Eight steps from concept to dispatch','A transparent, engineering-led workflow that keeps you informed at every stage.')}<div class="grid g4">${[['Consultation','We discuss your equipment, transport conditions and requirements.'],['Equipment Measurement','Precise measurements captured, on-site or from your specs.'],['CAD Design','3D models and technical drawings prepared for your approval.'],['Material Selection','Panels, hardware and foam chosen for weight and durability.'],['CNC Cutting','Panels and foam machined to exact tolerances.'],['Assembly','Skilled fabricators build and rivet the case structure.'],['Foam Installation','Custom inserts fitted to cradle every component.'],['Quality Inspection','Each case is stress-tested and inspected before dispatch.']].map(([t,d],i)=>`<article class="card"><em>0${i+1}</em><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>
  <section><div class="wrap">${head('Featured projects','Recent builds from our workshop')}<div class="grid g4">${[['Foam','Pelican and plastic cases with foam inserts','plastic-cases-and-foam-inserts'],['Production','Datastations','datastations-and-production-cases'],['Screens','TV Cases','led-screens-and-tv-cases'],['Audio','Audio mixer cases','dj-mixers-controller-cases']].map(([k,n,slug])=>{const p=PRODUCTS.find(x=>x.slug===slug);return `<a class="tile" href="#/products/${slug}"><img src="${PIMG(p)}" alt="${n}"><span><small>${k}</small>${n}</span></a>`}).join('')}</div></div></section>
  ${REVIEWS.length ? `<section class="alt center"><div class="wrap">${head('Testimonials','What our clients say')}<div class="card quote" id="review"></div></div></section>` : ''}
  <section><div class="wrap"><div class="cta"><h2>Need a Custom Flight Case?</h2><p>Our engineering team can design a protective solution specifically for your equipment.</p><a class="btn white" href="#/quote">Get a Free Quote →</a></div></div></section>`,

  about: () => banner('About Module Decor LLC','Engineered Protection. Built to Perform.','site/banner-about') + `
  <section><div class="wrap split"><div>${head('Company overview','Precision fabrication, engineered in the UAE')}<p>Module Decor LLC is a UAE-based manufacturer specialising in custom flight cases, ATA road cases, protective equipment cases and CNC foam packaging. For over fifteen years, our engineering and fabrication teams have delivered protective solutions for professional audio, broadcast, medical, military, industrial and commercial clients worldwide.</p><p>We combine computer-controlled manufacturing with skilled hand-craftsmanship, ensuring every case meets the highest standards of durability, precision and finish. From single prototypes to full production runs, we build cases that perform under the most demanding conditions.</p><a class="btn" href="#/contact">Work With Us</a></div><img src="${IMG('site/about-workshop')}" alt="Fabricator welding in a workshop"></div></section>
  ${stats()}
  <section><div class="wrap">${cards([['target','Our Mission',"To engineer protective transport solutions that safeguard the world's most valuable equipment, wherever it travels."],['eye','Our Vision',"To be the Middle East's most trusted manufacturer of custom flight cases and protective packaging."],['award','Quality Commitment','Every case is stress-tested and inspected to ATA 300 standards before it leaves our workshop.']],'g3')}</div></section>
  <section class="alt"><div class="wrap split"><img src="${IMG('site/about-capabilities')}" alt="Industrial plant"><div>${head('Capabilities','Manufacturing &amp; engineering expertise')}<ul class="checks">${['CNC panel &amp; foam cutting','In-house CAD &amp; 3D design','Aluminium extrusion fabrication','Screen printing &amp; engraving','Prototype to volume production','Export packing &amp; logistics'].map(x=>`<li>${x}</li>`).join('')}</ul></div></div></section>`,

  materials: () => banner('Materials','Premium panels, hardware and foam selected for strength, weight and durability.','site/banner-materials') + `
  <section><div class="wrap"><div class="grid g3" style="margin:0">${[['materials/birch-plywood','Birch Plywood','9mm &amp; 12mm multi-ply birch panels offering an exceptional strength-to-weight ratio and rigid structure.'],['materials/abs-laminated-panels','ABS Laminated Panels','Impact-resistant thermoplastic laminate bonded to plywood for scuff resistance and a clean finish.'],['materials/honeycomb-panels','Honeycomb Panels','Aluminium honeycomb core panels for ultralight cases where every kilogram counts.'],['materials/aluminium-extrusions','Aluminium Extrusions','Anodised aluminium profiles that lock panels and lids together with a secure, dust-tight seal.'],['materials/steel-ball-corners','Steel Ball Corners','Stackable zinc-plated ball corners that absorb impact and protect edges during transit.'],['materials/butterfly-latches','Butterfly Latches','Recessed spring-loaded latches that keep lids secure and hardware flush to the surface.'],['materials/spring-handles','Spring Handles','Ergonomic recessed spring handles rated for heavy loads and repeated handling.'],['materials/heavy-duty-casters','Heavy Duty Casters','Braked and non-braked castors rated for touring loads with smooth, quiet rolling.'],['materials/eva-foam','EVA Foam','Dense closed-cell EVA for structural inserts and durable, wipe-clean surfaces.'],['materials/pe-foam','PE Foam','Polyethylene foam, CNC-routed to cradle equipment with shock-absorbing precision.'],['materials/custom-cnc-foam','Custom CNC Foam','Multi-layer CNC-cut foam inserts designed from your CAD for a millimetre-perfect fit.']].map(([i,t,d])=>`<article class="card mat"><img src="${IMG(i)}" alt="${t}"><div><h3>${t}</h3><p>${d}</p></div></article>`).join('')}</div><p class="center" style="margin-top:36px"><a class="btn" href="#/contact">Discuss materials for your project</a></p></div></section>`,

  gallery: () => banner('Gallery','Inside our workshop — manufacturing, finished cases, foam inserts and custom projects.','site/banner-gallery') + `
  ${galleryHTML()}`,

  products: () => banner('Products','Explore our full range of protective transport solutions.','site/banner-products') + `<section><div class="wrap"><div class="grid g3" style="margin:0">${PRODUCTS.map(tile).join('')}</div></div></section>`,

  product: (p) => banner(plain(p.name),p.sub,'site/banner-product') + `
  <section><div class="wrap split" style="align-items:start"><div><img class="main-img" src="${PIMG(p)}" alt="${p.name}">${SITE.showPhotoNames?`<span class="fname" id="mainName">${p.slug}-1.jpg</span>`:''}<div class="thumbs">${Array.from({length:PHOTOS_PER_PRODUCT},(_,k)=>k+1).map(n=>`<figure><img class="${n>1?'':'on'}" src="${PIMG(p,n)}" alt="${p.name} view ${n}" data-name="${p.slug}-${n}.jpg">${fname(p.slug+'-'+n+'.jpg')}</figure>`).join('')}</div></div>
  <div><span class="pill">${p.tag}</span><h2 style="font-size:28px">${p.name}</h2><p>${p.name} from Module Decor LLC are engineered and hand-built in the UAE to protect your most valuable equipment. Every unit is manufactured around your precise dimensions using CNC-cut panels, premium touring hardware and custom foam interiors — delivering ATA-grade protection with a professional, branded finish.</p><h3 style="margin-top:26px">Specifications</h3><div class="specs">${[['Panel',p.spec.panel],['Extrusion',p.spec.extrusion],['Foam',p.spec.foam],['Lead time',p.spec.lead]].map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div></div></div></section>
  <section class="alt center"><div class="wrap" style="max-width:1000px">${head('Request a quote',`Get pricing for your ${p.name}`)}<div style="height:36px"></div>${quoteForm(p.name)}</div></section>`,

  quote: () => banner('Request a Quote','Tell us about your equipment and we will prepare pricing.','site/banner-quote') + `<section class="alt"><div class="wrap" style="max-width:1000px">${quoteForm()}</div></section>`,

  faq: () => banner('FAQ','Common questions about our cases and process.','site/banner-faq') + `<section><div class="wrap" style="max-width:860px">${[['Can you build a case to my exact dimensions?','Yes. Every case is engineered around your equipment dimensions and workflow.'],['What is the typical lead time?','1–4 weeks, depending on design and quantity.'],['What warranty do you offer?','A 2-year warranty.'],['Which materials do you use?','Birch plywood, ABS laminate and honeycomb panels, anodised aluminium extrusions, and PE or EVA foam.'],['Do you ship outside the UAE?','Yes. Cases are export packed and shipped to your destination.'],['How do I get a quote?','Fill in the quote form with your dimensions, quantity and any photos or CAD files.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`,

  contact: () => banner('Contact','Talk to our engineering and sales team.','site/banner-contact') + `
  <section><div class="wrap split" style="align-items:start"><div>${head('Get in touch',"We're here to help")}${[['phone','Phone',SITE.phone,'tel:'+SITE.phone.replace(/ /g,'')],['mail','Email',SITE.email,'mailto:'+SITE.email],['chat','WhatsApp',SITE.phone,'https://wa.me/'+SITE.whatsapp],['pin','Address',SITE.address],['clock','Business Hours',SITE.hours]].map(([i,l,v,h])=>`<a class="info" ${h?`href="${h}"`:''}><span class="badge">${icon(i)}</span><span><small>${l}</small><b>${v}</b></span></a>`).join('')}${socials()}<iframe title="Map" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed"></iframe></div>
  <form class="form" data-subject="Website message"><label>Name *<input name="Name" required placeholder="Your name"></label><label>Email *<input name="Email" type="email" required placeholder="you@company.com"></label><label>Phone<input name="Phone" type="tel" placeholder="+971 …"></label><label>Subject<input name="Subject" placeholder="How can we help?"></label><label class="full">Message *<textarea name="Message" required placeholder="Tell us about your requirements…"></textarea></label><button class="btn full">Send Message</button><p class="note full" role="status"></p></form></div></section>`
};

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

function chrome(){
  $('#header').innerHTML = `<div class="wrap">${logo()}<nav><div class="drop"><button aria-haspopup="true">Products ▾</button><div class="menu">${PRODUCTS.map(p=>`<a href="#/products/${p.slug}">${p.name}</a>`).join('')}<a class="all" href="#/products">View all products →</a></div></div>${[['','Home'],['about','About'],['materials','Materials'],['gallery','Gallery'],['faq','FAQ'],['contact','Contact']].map(([r,t])=>`<a data-r="${r}" href="#/${r}">${t}</a>`).join('')}</nav><div class="tools"><button class="icon" id="openSearch" aria-label="Search">${icon('search')}</button><button class="icon" id="theme" aria-label="Dark mode">${icon('moon')}</button><a class="btn sm" href="#/quote">Request a Quote</a><button class="icon" id="burger" aria-label="Menu">${icon('menu')}</button></div></div>`;
  $('#footer').innerHTML = `<div class="wrap"><div class="cols"><div>${logo()}<p>Engineered Protection. Built to Perform. Premium custom flight cases and protective transport solutions, engineered in the UAE.</p>${socials()}</div><div><h4>PRODUCTS</h4>${PRODUCTS.slice(0,7).map(p=>`<a href="#/products/${p.slug}">${p.name}</a>`).join('')}</div><div><h4>COMPANY</h4>${[['about','About Us'],['materials','Materials'],['gallery','Gallery'],['faq','FAQ'],['quote','Request a Quote']].map(([r,t])=>`<a href="#/${r}">${t}</a>`).join('')}</div><div><h4>CONTACT</h4><a href="tel:${SITE.phone.replace(/ /g,'')}">${SITE.phone}</a><a href="mailto:${SITE.email}">${SITE.email}</a><a href="https://wa.me/${SITE.whatsapp}">WhatsApp</a><p>${SITE.address}</p></div></div><div class="base"><span>© ${new Date().getFullYear()} Module Decor LLC. All rights reserved.</span><span>Engineered Protection. Built to Perform.</span></div></div>`;
}

function onScroll(){
  const h = $('#header'), over = !!$('.hero, .banner') && scrollY < 20 && !$('nav.open');
  h.classList.toggle('solid', !over); h.classList.toggle('over', over);
}

let reviewIndex = 0;
function showReview(){
  const box = $('#review'); if(!box) return;
  const [q,n,r] = REVIEWS[reviewIndex];
  box.innerHTML = `<p>“${q}”</p><h3 style="font-size:15px;margin:18px 0 0">${n}</h3><p style="font-size:13px;color:var(--muted)">${r}</p><div class="dots">${REVIEWS.map((_,i)=>`<button data-review="${i}" class="${i===reviewIndex?'on':''}" aria-label="Review ${i+1}"></button>`).join('')}</div>`;
}

function route(){
  const [page='', slug] = location.hash.replace(/^#\/?/,'').split('/');
  const product = page==='products' && PRODUCTS.find(p=>p.slug===slug);
  $('#app').innerHTML = product ? PAGES.product(product) : (PAGES[page] || PAGES[''])();
  // banner --img is already resolved to a safe URL
  $$('nav a[data-r]').forEach(a=>a.classList.toggle('on', a.dataset.r===page));
  $('nav').classList.remove('open'); $('.drop').classList.remove('open'); $('#search').hidden = true;
  document.activeElement?.blur();
  const heading = product ? plain(product.name) : {about:'About',materials:'Materials',gallery:'Gallery',products:'Products',quote:'Request a Quote',faq:'FAQ',contact:'Contact'}[page];
  document.title = heading ? `${heading} | Module Decor LLC` : 'Module Decor LLC | Custom Flight Cases, UAE';
  galFilter = 'All'; galShown = GALLERY_PAGE; if($('#gal')) applyGallery();
  showReview(); scrollTo(0,0); onScroll();
}

document.addEventListener('click', e => {
  const t = e.target, hit = s => t.closest(s);
  if(hit('#theme')){ document.body.classList.toggle('dark'); try{localStorage.dark = document.body.classList.contains('dark')?'1':''}catch{} }
  else if(hit('#burger')){ $('nav').classList.toggle('open'); onScroll(); }
  else if(hit('.drop>button')) $('.drop').classList.toggle('open');
  else if(hit('#openSearch')){ $('#search').hidden=false; $('#q').value=''; find(''); $('#q').focus(); }
  else if(t.id==='search' || hit('#results a')) $('#search').hidden=true;
  else if(hit('[data-filter]')){ galFilter=hit('[data-filter]').dataset.filter; $$('[data-filter]').forEach(b=>b.classList.toggle('on',b.dataset.filter===galFilter)); applyGallery(); }
  else if(hit('#more')){ galShown += GALLERY_PAGE; applyGallery(); }
  else if(hit('.masonry figure')){ const d=document.createElement('div'); d.className='light'; d.innerHTML=`<img src="${hit('figure').querySelector('img').src}" alt="">`; d.onclick=()=>d.remove(); document.body.append(d); }
  else if(hit('.thumbs img')){ $('.main-img').src=t.src; if($('#mainName')) $('#mainName').textContent=t.dataset.name; $$('.thumbs img').forEach(i=>i.classList.toggle('on',i===t)); }
  else if(hit('[data-review]')){ reviewIndex=+t.dataset.review; showReview(); }
});

function find(q){
  const all = [...PRODUCTS.map(p=>[plain(p.name),'products/'+p.slug]),['About','about'],['Materials','materials'],['Gallery','gallery'],['FAQ','faq'],['Contact','contact'],['Request a Quote','quote']];
  $('#results').innerHTML = all.filter(([n])=>n.toLowerCase().includes(q.toLowerCase())).map(([n,r])=>`<a href="#/${r}">${n}</a>`).join('') || '<p class="note" style="padding:12px">No results</p>';
}
$('#q').addEventListener('input', e=>find(e.target.value));
addEventListener('keydown', e=>{ if(e.key==='Escape'){ $('#search').hidden=true; $('.light')?.remove(); } });

/* file upload */
const showFiles = input => input.parentElement.querySelector('span').textContent = [...input.files].map(f=>f.name).join(', ') || 'Drag & drop files here, or click to browse';
document.addEventListener('change', e=>{ if(e.target.type==='file') showFiles(e.target); });
['dragover','dragleave','drop'].forEach(type=>document.addEventListener(type, e=>{
  const zone = e.target.closest?.('.upload'); if(!zone) return;
  e.preventDefault(); zone.classList.toggle('over', type==='dragover');
  if(type==='drop'){ const input=zone.querySelector('input'); input.files=e.dataTransfer.files; showFiles(input); }
}));

/* forms */
document.addEventListener('submit', async e=>{
  e.preventDefault();
  const form=e.target, status=form.querySelector('[role=status]'), data=new FormData(form);
  if(SITE.formEndpoint){
    status.textContent='Sending…';
    try{
      const res = await fetch(SITE.formEndpoint,{method:'POST',body:data,headers:{Accept:'application/json'}});
      if(!res.ok) throw 0;
      form.reset(); form.querySelectorAll('input[type=file]').forEach(showFiles); status.textContent='Thank you. Your request has been sent.';
    }catch{ status.textContent=`Could not send. Please email ${SITE.email}.`; }
  }else{
    const body=[...data].filter(([,v])=>typeof v==='string' && v).map(([k,v])=>`${k}: ${v}`).join('\n');
    location.href=`mailto:${SITE.email}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
    status.textContent='Your email app should open. Attach any files there, then press send.';
  }
});

chrome();
/* floating WhatsApp button */
document.body.insertAdjacentHTML('beforeend', `<a id="wa" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Module Decor, I would like a quote for a flight case.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2024 Fonticons, Inc. --><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg></a>`);
try{ if(localStorage.dark) document.body.classList.add('dark'); }catch{}
addEventListener('hashchange', route);
addEventListener('scroll', onScroll);
route();

/* count-up: the stat numbers run from 0 each time they scroll into view */
const running = new WeakMap();
function countUp(el){
  const final = el.dataset.final, target = +final.replace(/\D/g,''), suffix = final.replace(/[\d,]/g,'');
  const start = performance.now(), duration = 2000;
  cancelAnimationFrame(running.get(el));
  const step = now => {
    const t = Math.min(Math.max((now-start)/duration, 0), 1), eased = 1-Math.pow(1-t, 3);
    el.textContent = Math.round(target*eased).toLocaleString('en-US') + suffix;
    if(t<1) running.set(el, requestAnimationFrame(step));
  };
  running.set(el, requestAnimationFrame(step));
}
const statsObserver = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
  if(isIntersecting) countUp(target);
  else { cancelAnimationFrame(running.get(target)); target.textContent = '0' + target.dataset.final.replace(/[\d,]/g,''); }
}), {threshold:.6});
function watchStats(){
  statsObserver.disconnect();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('.stats b').forEach(el => { el.dataset.final ||= el.textContent; statsObserver.observe(el); });
}
addEventListener('hashchange', watchStats);
watchStats();
