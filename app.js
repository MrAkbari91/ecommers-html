// ══════════════════════════════════════════════════════
// PRODUCT DATA
// ══════════════════════════════════════════════════════
const PRODUCTS = {
"arch-floor-lamp":{id:"arch-floor-lamp",name:"Arch Floor Lamp",emoji:"🕯️",price:189,oldPrice:240,tag:"sale",tagText:"Sale",desc:"Brass arched lamp with marble base, warm 2700K",collections:["new-in","living","lighting"]},
"cloud-sofa":{id:"cloud-sofa",name:"Cloud Sofa",emoji:"☁️",price:1290,oldPrice:null,tag:"hot",tagText:"Limited",desc:"Bouclé 3-seater, deep cushions, 4 colour options",collections:["new-in","living"]},
"terrazzo-tray":{id:"terrazzo-tray",name:"Terrazzo Tray",emoji:"🪨",price:54,oldPrice:null,tag:"new",tagText:"New",desc:"Hand-poured Italian terrazzo, set of 2 sizes",collections:["new-in","kitchen"]},
"woven-throw":{id:"woven-throw",name:"Woven Throw",emoji:"🧶",price:89,oldPrice:110,tag:"sale",tagText:"Sale",desc:"Merino wool, 130×180cm, available in 6 colours",collections:["new-in","living","bedroom"]},
"walnut-side-table":{id:"walnut-side-table",name:"Walnut Side Table",emoji:"🪵",price:245,oldPrice:null,tag:"new",tagText:"New",desc:"Solid walnut with slim hairpin legs, handmade",collections:["new-in"]},
"ceramic-vase-set":{id:"ceramic-vase-set",name:"Ceramic Vase Set",emoji:"🏺",price:76,oldPrice:null,tag:"new",tagText:"New",desc:"Hand-thrown, glazed finish, set of 3 heights",collections:["new-in"]},
"linen-duvet-cover":{id:"linen-duvet-cover",name:"Linen Duvet Cover",emoji:"🛏",price:120,oldPrice:null,tag:"new",tagText:"New",desc:"Stonewashed linen, 200TC, double & king sizes",collections:["new-in","bedroom"]},
"pendant-shade":{id:"pendant-shade",name:"Pendant Shade",emoji:"💡",price:68,oldPrice:85,tag:"sale",tagText:"Sale",desc:"Rattan woven pendant, 40cm diameter, E27 fit",collections:["new-in","lighting"]},
"oak-coffee-table":{id:"oak-coffee-table",name:"Oak Coffee Table",emoji:"🪵",price:380,oldPrice:null,tag:"",tagText:"Popular",desc:"Solid oak top with woven cane shelf below",collections:["living"]},
"gallery-frame-set":{id:"gallery-frame-set",name:"Gallery Frame Set",emoji:"🖼️",price:64,oldPrice:null,tag:"",tagText:"Set",desc:"A4 matte black frames, pack of 6, wall template",collections:["living"]},
"linen-curtains":{id:"linen-curtains",name:"Linen Curtains",emoji:"🪟",price:150,oldPrice:null,tag:"",tagText:"Popular",desc:"Eyelet linen panels, pair, 4 neutral colours",collections:["living"]},
"boucle-headboard":{id:"boucle-headboard",name:"Bouclé Headboard",emoji:"🪑",price:420,oldPrice:null,tag:"new",tagText:"New",desc:"King size, velvet loop fabric, 5 colour options",collections:["bedroom"]},
"bedside-lamp":{id:"bedside-lamp",name:"Bedside Lamp",emoji:"💡",price:95,oldPrice:120,tag:"sale",tagText:"Sale",desc:"Ceramic base, linen shade, touch-dim switch",collections:["bedroom","lighting"]},
"cotton-pillowcase":{id:"cotton-pillowcase",name:"Cotton Pillowcase",emoji:"🌙",price:38,oldPrice:null,tag:"",tagText:"Essential",desc:"Percale 400TC, pair, 8 colourways available",collections:["bedroom"]},
"ceramic-mug-set":{id:"ceramic-mug-set",name:"Ceramic Mug Set",emoji:"☕",price:48,oldPrice:null,tag:"hot",tagText:"Bestseller",desc:"Handmade, set of 4, matte glaze, dishwasher safe",collections:["kitchen"]},
"chopping-board":{id:"chopping-board",name:"Chopping Board",emoji:"🍳",price:85,oldPrice:null,tag:"",tagText:"Popular",desc:"End-grain walnut, 40×28cm, with juice groove",collections:["kitchen"]},
"kitchen-canisters":{id:"kitchen-canisters",name:"Kitchen Canisters",emoji:"🏺",price:72,oldPrice:null,tag:"",tagText:"Set",desc:"Stoneware trio with bamboo lids, airtight seal",collections:["kitchen"]},
"herb-garden-kit":{id:"herb-garden-kit",name:"Herb Garden Kit",emoji:"🌿",price:55,oldPrice:70,tag:"sale",tagText:"Sale",desc:"Ceramic planters, drip tray & heirloom seeds set",collections:["kitchen"]},
"serving-bowl":{id:"serving-bowl",name:"Serving Bowl",emoji:"🥣",price:65,oldPrice:null,tag:"new",tagText:"New",desc:"Large hand-thrown ceramic, 30cm, reactive glaze",collections:["kitchen"]},
"brass-tap-ware":{id:"brass-tap-ware",name:"Brass Tap Ware",emoji:"🔧",price:240,oldPrice:null,tag:"",tagText:"Premium",desc:"Mixer tap, brushed brass, standard 35mm fitting",collections:["kitchen"]},
"led-strip-kit":{id:"led-strip-kit",name:"LED Strip Kit",emoji:"✨",price:42,oldPrice:null,tag:"",tagText:"Easy Fit",desc:"Warm white, 5m, dimmer remote included, IP20",collections:["lighting"]},
"teak-lounger":{id:"teak-lounger",name:"Teak Lounger",emoji:"🌅",price:380,oldPrice:null,tag:"",tagText:"Premium",desc:"FSC teak, 5-position adjustable backrest, foldable",collections:["outdoor"]},
"outdoor-rug":{id:"outdoor-rug",name:"Outdoor Rug",emoji:"🌿",price:145,oldPrice:null,tag:"",tagText:"Popular",desc:"Polypropylene weave, 180×270cm, UV resistant",collections:["outdoor"]},
"string-lights":{id:"string-lights",name:"String Lights",emoji:"🌟",price:45,oldPrice:null,tag:"new",tagText:"New",desc:"Solar powered, 10m, warm Edison bulbs, IP44",collections:["outdoor"]},
"planter-set":{id:"planter-set",name:"Planter Set",emoji:"🪴",price:88,oldPrice:110,tag:"sale",tagText:"Sale",desc:"Weathered finish fibreclay, 3 sizes, drainage holes",collections:["outdoor"]},
"bistro-table-set":{id:"bistro-table-set",name:"Bistro Table Set",emoji:"☕",price:290,oldPrice:null,tag:"",tagText:"Set",desc:"Powder-coated steel + mosaic top, 2 chairs included",collections:["outdoor"]},
"desk-lamp":{id:"desk-lamp",name:"Desk Lamp",emoji:"💡",price:135,oldPrice:null,tag:"",tagText:"Smart",desc:"Adjustable arm, 15W wireless charging base included",collections:["office"]},
"oak-desk":{id:"oak-desk",name:"Oak Desk",emoji:"🖥️",price:680,oldPrice:null,tag:"",tagText:"Premium",desc:"Solid oak, 140cm wide, built-in cable management",collections:["office"]},
"ergonomic-chair":{id:"ergonomic-chair",name:"Ergonomic Chair",emoji:"🪑",price:420,oldPrice:null,tag:"hot",tagText:"Top Pick",desc:"Mesh back, lumbar support, 5-year warranty",collections:["office"]},
"desk-organiser":{id:"desk-organiser",name:"Desk Organiser",emoji:"📋",price:38,oldPrice:null,tag:"new",tagText:"New",desc:"Bamboo compartment set, 5 pieces, modular design",collections:["office"]}
};

const COLLECTIONS = {
"new-in":{name:"New In",count:8,items:["arch-floor-lamp","cloud-sofa","terrazzo-tray","woven-throw","walnut-side-table","ceramic-vase-set","linen-duvet-cover","pendant-shade"]},
"living":{name:"Living",count:6,items:["cloud-sofa","oak-coffee-table","arch-floor-lamp","woven-throw","gallery-frame-set","linen-curtains"]},
"bedroom":{name:"Bedroom",count:5,items:["linen-duvet-cover","boucle-headboard","woven-throw","bedside-lamp","cotton-pillowcase"]},
"kitchen":{name:"Kitchen",count:7,items:["terrazzo-tray","ceramic-mug-set","chopping-board","kitchen-canisters","herb-garden-kit","serving-bowl","brass-tap-ware"]},
"lighting":{name:"Lighting",count:4,items:["arch-floor-lamp","pendant-shade","bedside-lamp","led-strip-kit"]},
"outdoor":{name:"Outdoor",count:5,items:["teak-lounger","outdoor-rug","string-lights","planter-set","bistro-table-set"]},
"office":{name:"Office",count:4,items:["desk-lamp","oak-desk","ergonomic-chair","desk-organiser"]}
};

// ══════════════════════════════════════════════════════
// CART SYSTEM
// ══════════════════════════════════════════════════════
const Cart = {
  items: [],
  load() {
    try { const d = localStorage.getItem('maison_cart'); if(d) this.items = JSON.parse(d); } catch(e){}
    this.render();
  },
  save() { localStorage.setItem('maison_cart', JSON.stringify(this.items)); this.render(); },
  add(id, qty=1) {
    const existing = this.items.find(i => i.id === id);
    if(existing) existing.qty += qty;
    else this.items.push({id, qty});
    this.save();
    this.bumpBadge();
    showToast(`${PRODUCTS[id].name} added to cart`);
  },
  remove(id) {
    const el = document.querySelector(`[data-cart-id="${id}"]`);
    if(el) { el.classList.add('removing'); setTimeout(()=>{ this.items = this.items.filter(i=>i.id!==id); this.save(); },300); }
    else { this.items = this.items.filter(i=>i.id!==id); this.save(); }
  },
  updateQty(id, delta) {
    const item = this.items.find(i=>i.id===id);
    if(!item) return;
    item.qty += delta;
    if(item.qty < 1) this.remove(id);
    else this.save();
  },
  get total() { return this.items.reduce((s,i)=>s+PRODUCTS[i.id].price*i.qty,0); },
  get count() { return this.items.reduce((s,i)=>s+i.qty,0); },
  bumpBadge() {
    const b = document.getElementById('cartBadge');
    b.classList.add('bump');
    setTimeout(()=>b.classList.remove('bump'),300);
  },
  render() {
    const badge = document.getElementById('cartBadge');
    const empty = document.getElementById('cartEmpty');
    const itemsEl = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    const subtotal = document.getElementById('cartSubtotal');
    if(!badge) return;
    badge.textContent = this.count;
    if(this.items.length === 0) {
      if(empty) empty.style.display = 'flex';
      if(itemsEl) itemsEl.innerHTML = '';
      if(footer) footer.style.display = 'none';
    } else {
      if(empty) empty.style.display = 'none';
      if(footer) footer.style.display = 'block';
      if(itemsEl) {
        itemsEl.innerHTML = this.items.map(item => {
          const p = PRODUCTS[item.id];
          return `<div class="cart-item" data-cart-id="${item.id}">
            <div class="cart-item__img">${p.emoji}</div>
            <div class="cart-item__info">
              <div><div class="cart-item__name">${p.name}</div><div class="cart-item__price">£${p.price}${p.oldPrice?` <s>£${p.oldPrice}</s>`:''}</div></div>
              <div class="cart-item__actions">
                <div class="qty-control">
                  <button onclick="Cart.updateQty('${item.id}',-1)" aria-label="Decrease">−</button>
                  <span>${item.qty}</span>
                  <button onclick="Cart.updateQty('${item.id}',1)" aria-label="Increase">+</button>
                </div>
                <button class="cart-item__remove" onclick="Cart.remove('${item.id}')" aria-label="Remove">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                </button>
              </div>
            </div>
          </div>`;
        }).join('');
      }
      if(subtotal) subtotal.textContent = `£${this.total.toLocaleString()}`;
    }
  }
};

// ══════════════════════════════════════════════════════
// UI HELPERS
// ══════════════════════════════════════════════════════
function showToast(msg) {
  const container = document.getElementById('toastContainer');
  if(!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(()=>{ toast.classList.add('removing'); setTimeout(()=>toast.remove(),300); },3000);
}

function navigateTo(url) {
  const pt = document.getElementById('pageTransition');
  if(pt) { pt.classList.add('active'); setTimeout(()=>window.location.href=url,400); }
  else window.location.href = url;
}

function renderPCard(p) {
  return `<a href="product.html?id=${p.id}" class="p-card" onclick="event.stopPropagation();navigateTo('product.html?id=${p.id}');return false;">
    <div class="p-card__img">${p.emoji}</div>
    <div class="p-card__body">
      <div>
        ${p.tag?`<span class="p-card__tag ${p.tag}">${p.tagText}</span>`:''}
        <div class="p-card__name">${p.name}</div>
        <div class="p-card__desc">${p.desc}</div>
      </div>
      <div class="p-card__footer">
        <div class="p-card__price">£${p.price}${p.oldPrice?` <s>£${p.oldPrice}</s>`:''}</div>
        <button class="p-card__add" onclick="event.preventDefault();event.stopPropagation();Cart.add('${p.id}');this.classList.add('adding');setTimeout(()=>this.classList.remove('adding'),600);" aria-label="Add to cart">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>
    </div>
    <span class="p-card__arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg></span>
  </a>`;
}

function renderProductCard(p) {
  return `<div class="product-card" onclick="navigateTo('product.html?id=${p.id}')">
    <div class="product-card__img">
      ${p.tag?`<span class="product-card__badge ${p.tag}">${p.tagText}</span>`:''}
      ${p.emoji}
      <div class="product-card__quick">Quick View</div>
    </div>
    <div class="product-card__info">
      <div class="product-card__name">${p.name}</div>
      <div class="product-card__desc">${p.desc}</div>
      <div class="product-card__footer">
        <div class="product-card__price">£${p.price}${p.oldPrice?` <s>£${p.oldPrice}</s>`:''}</div>
        <button class="product-card__add" onclick="event.stopPropagation();addToCartAnim(this,'${p.id}')" aria-label="Add to cart">
          <svg class="add-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <svg class="add-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>
        </button>
      </div>
    </div>
  </div>`;
}

function addToCartAnim(btn, id) {
  btn.classList.add('adding');
  setTimeout(()=>{
    btn.classList.remove('adding');
    btn.classList.add('added');
    Cart.add(id);
    setTimeout(()=>btn.classList.remove('added'),1500);
  },600);
}

// ══════════════════════════════════════════════════════
// DRAWER CONTROLLER
// ══════════════════════════════════════════════════════
let drawerOpen = false, cartOpen = false;

function setDrawer(open, colId) {
  drawerOpen = open;
  document.body.classList.toggle('drawer-open', open);
  const btn = document.getElementById('hamburgerBtn');
  if(btn) btn.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if(open && colId) switchCollection(colId);
}

function switchCollection(colId) {
  document.querySelectorAll('.col-item').forEach(el=>{
    el.classList.toggle('active', el.dataset.col === colId);
  });
  document.querySelectorAll('.col-section').forEach(el=>{
    el.classList.toggle('active', el.dataset.section === colId);
  });
  const panel = document.getElementById('productsPanel');
  if(panel) panel.scrollTop = 0;
}

function setCart(open) {
  cartOpen = open;
  document.body.classList.toggle('cart-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

// ══════════════════════════════════════════════════════
// DYNAMIC NAV
// ══════════════════════════════════════════════════════
function updateDynamicNav() {
  const nav = document.getElementById('headerNav');
  const moreBtn = document.getElementById('navMore');
  if(!nav || !moreBtn || window.innerWidth < 900) return;

  const items = Array.from(nav.querySelectorAll('.nav-item'));
  const navWidth = nav.clientWidth;
  let totalWidth = 0, visibleCount = 0;

  items.forEach((item, i) => {
    item.style.display = '';
    totalWidth += item.offsetWidth + 4;
    if(totalWidth > navWidth - 60) {
      item.style.display = 'none';
    } else {
      visibleCount = i + 1;
    }
  });

  const hidden = items.filter((_,i) => i >= visibleCount);
  if(hidden.length > 0) {
    moreBtn.style.display = 'flex';
    moreBtn.onclick = () => setDrawer(true, hidden[0].href.includes('?col=') ? hidden[0].href.split('?col=')[1] : 'new-in');
  } else {
    moreBtn.style.display = 'none';
  }
}

// ══════════════════════════════════════════════════════
// THEME
// ══════════════════════════════════════════════════════
function initTheme() {
  const saved = localStorage.getItem('maison_theme');
  if(saved) document.documentElement.setAttribute('data-theme', saved);
  const btn = document.getElementById('themeToggle');
  if(btn) btn.addEventListener('click', ()=>{
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('maison_theme', next);
  });
}

// ══════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', ()=>{
  Cart.load();
  initTheme();
  updateDynamicNav();
  window.addEventListener('resize', updateDynamicNav);

  // Header scroll
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', ()=>{
    if(header) header.classList.toggle('scrolled', window.scrollY > 10);
  });

  // Drawer controls
  const hamburger = document.getElementById('hamburgerBtn');
  const overlay = document.getElementById('drawerOverlay');
  const cartBtn = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartClose');
  const cartOverlay = document.getElementById('cartOverlay');

  if(hamburger) hamburger.addEventListener('click', ()=>setDrawer(!drawerOpen));
  if(overlay) overlay.addEventListener('click', ()=>setDrawer(false));
  if(cartBtn) cartBtn.addEventListener('click', ()=>setCart(true));
  if(cartClose) cartClose.addEventListener('click', ()=>setCart(false));

  // Collection nav
  const colNav = document.getElementById('collectionNav');
  if(colNav) {
    colNav.addEventListener('click', e=>{
      const item = e.target.closest('.col-item');
      if(item) switchCollection(item.dataset.col);
    });
    colNav.addEventListener('keydown', e=>{
      if(e.key==='Enter'){ const item=e.target.closest('.col-item'); if(item) switchCollection(item.dataset.col); }
    });
  }

  // Escape
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape'){ if(drawerOpen)setDrawer(false); if(cartOpen)setCart(false); }
  });

  // Populate drawer grids
  Object.keys(COLLECTIONS).forEach(key=>{
    const grid = document.getElementById('grid-'+key);
    if(grid) grid.innerHTML = COLLECTIONS[key].items.map(id=>renderPCard(PRODUCTS[id])).join('');
  });

  // GSAP Animations
  if(typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero__eyebrow, .hero__title, .hero__desc, .hero__cta-group', {
      y:40, opacity:0, duration:.8, stagger:.15, ease:'power3.out', delay:.2
    });
    gsap.utils.toArray('.section-head').forEach(head=>{
      gsap.from(head, {scrollTrigger:{trigger:head,start:'top 85%'},y:30,opacity:0,duration:.6,ease:'power3.out'});
    });
    gsap.utils.toArray('.product-card, .tile').forEach((el,i)=>{
      gsap.from(el, {scrollTrigger:{trigger:el,start:'top 90%'},y:30,opacity:0,duration:.5,delay:i*.05,ease:'power3.out'});
    });
  }
});
