/* MobiStore — toko online dengan pencarian semantik berbasis ontologi.
   Tanpa database: semua data ada di file ini (array JavaScript). */

// ---------- ONTOLOGI ----------
// Kelas bertingkat: cari kelas induk, semua subkelas ikut ketemu.
const ONTOLOGY = {
  subclassOf: {
    Flagship: "Smartphone", Gaming: "Smartphone", Kamera: "Smartphone",
    Smartphone: "Produk", Tablet: "Produk", Smartwatch: "Produk",
    Casing: "Aksesoris", Charger: "Aksesoris", Earbuds: "Aksesoris",
    Aksesoris: "Produk"
  },
  // Kata sehari-hari -> konsep yang dipahami mesin
  synonyms: {
    hp: "Smartphone", handphone: "Smartphone", ponsel: "Smartphone", smartphone: "Smartphone",
    iphone: "Apple", apple: "Apple", samsung: "Samsung", xiaomi: "Xiaomi", google: "Google", pixel: "Google", rog: "ASUS ROG",
    gaming: "Gaming", game: "Gaming", "main game": "Gaming",
    kamera: "Kamera", foto: "Kamera", fotografi: "Kamera",
    flagship: "Flagship", terbaik: "Flagship", premium: "Flagship",
    aksesoris: "Aksesoris", casing: "Casing", case: "Casing", charger: "Charger", cas: "Charger",
    earbuds: "Earbuds", tws: "Earbuds", tablet: "Tablet", smartwatch: "Smartwatch", jam: "Smartwatch"
  },
  needs: {
    gaming: "Gaming", game: "Gaming", kamera: "Kamera", foto: "Kamera",
    baterai: "BateraiAwet", awet: "BateraiAwet", murah: "Budget", budget: "Budget", hemat: "Budget"
  }
};

function ancestorsOf(cls) {
  const chain = [cls];
  let cur = cls;
  while (ONTOLOGY.subclassOf[cur]) { cur = ONTOLOGY.subclassOf[cur]; chain.push(cur); }
  return chain;
}

// ---------- DATA PRODUK (tanpa database) ----------
const PRODUCTS = [
  { id:"iphone-15-pro-max", name:"iPhone 15 Pro Max", spec:"256GB · Titanium", brand:"Apple", category:"Flagship", price:18999000, rating:4.9, reviews:328, tag:"NEW", gradient:"linear-gradient(160deg,#a855f7,#312e81)", needs:["Kamera","Flagship"], desc:"Chip A17 Pro, kamera 48MP zoom 5x, bodi titanium.", compatible:["casing-magsafe","charger-20w","airpods-pro"] },
  { id:"samsung-s24-ultra", name:"Samsung Galaxy S24 Ultra", spec:"256GB · 5G", brand:"Samsung", category:"Flagship", price:16999000, rating:4.8, reviews:296, gradient:"linear-gradient(160deg,#94a3b8,#334155)", needs:["Kamera","BateraiAwet"], desc:"S Pen, kamera 200MP, Galaxy AI, baterai 5000mAh.", compatible:["charger-45w","galaxy-buds"] },
  { id:"rog-phone-8", name:"ASUS ROG Phone 8", spec:"256GB · 165Hz", brand:"ASUS ROG", category:"Gaming", price:10999000, rating:4.8, reviews:187, tag:"GAMING", gradient:"linear-gradient(160deg,#ef4444,#450a0a)", needs:["Gaming","BateraiAwet"], desc:"Snapdragon 8 Gen 3, layar 165Hz, pendingin AeroActive.", compatible:["charger-65w","rog-case"] },
  { id:"xiaomi-14-ultra", name:"Xiaomi 14 Ultra", spec:"512GB · Leica", brand:"Xiaomi", category:"Kamera", price:15999000, rating:4.7, reviews:143, gradient:"linear-gradient(160deg,#f59e0b,#78350f)", needs:["Kamera"], desc:"Kamera Leica 1 inci, cocok buat fotografi serius.", compatible:["charger-90w"] },
  { id:"pixel-8-pro", name:"Google Pixel 8 Pro", spec:"128GB · Tensor G3", brand:"Google", category:"Kamera", price:12499000, rating:4.7, reviews:158, gradient:"linear-gradient(160deg,#38bdf8,#1e3a8a)", needs:["Kamera"], desc:"Foto malam terbaik di kelasnya, update Android tercepat.", compatible:["charger-30w","pixel-buds"] },
  { id:"poco-x6-pro", name:"POCO X6 Pro", spec:"256GB · Dimensity 8300", brand:"Xiaomi", category:"Gaming", price:3999000, rating:4.6, reviews:412, tag:"BEST VALUE", gradient:"linear-gradient(160deg,#facc15,#713f12)", needs:["Gaming","Budget"], desc:"Performa gaming kencang di harga 4 jutaan.", compatible:["charger-67w"] },
  { id:"samsung-a55", name:"Samsung Galaxy A55", spec:"256GB · IP67", brand:"Samsung", category:"Smartphone", price:5499000, rating:4.6, reviews:264, gradient:"linear-gradient(160deg,#60a5fa,#1d4ed8)", needs:["Budget","BateraiAwet"], desc:"Seimbang buat harian: layar bagus, baterai awet, tahan air.", compatible:["charger-25w","galaxy-buds"] },
  { id:"iphone-13", name:"iPhone 13", spec:"128GB", brand:"Apple", category:"Smartphone", price:9499000, rating:4.7, reviews:521, gradient:"linear-gradient(160deg,#f472b6,#831843)", needs:["Kamera","Budget"], desc:"iPhone paling masuk akal buat masuk ekosistem Apple.", compatible:["casing-magsafe","charger-20w","airpods-pro"] },
  { id:"casing-magsafe", name:"Casing MagSafe iPhone", spec:"Kompatibel iPhone 13–15", brand:"Apple", category:"Casing", price:299000, rating:4.8, reviews:890, gradient:"linear-gradient(160deg,#c4b5fd,#6d28d9)", needs:[], desc:"Casing magnetik, kompatibel dengan iPhone 13, 14, dan 15 series.", compatible:["iphone-15-pro-max","iphone-13"] },
  { id:"airpods-pro", name:"AirPods Pro 2", spec:"ANC · USB-C", brand:"Apple", category:"Earbuds", price:3499000, rating:4.9, reviews:640, gradient:"linear-gradient(160deg,#e5e7eb,#9ca3af)", needs:[], desc:"Noise cancelling adaptif, pasangan ideal iPhone.", compatible:["iphone-15-pro-max","iphone-13"] },
  { id:"galaxy-buds", name:"Galaxy Buds2 Pro", spec:"ANC · 24-bit audio", brand:"Samsung", category:"Earbuds", price:2299000, rating:4.7, reviews:310, gradient:"linear-gradient(160deg,#a5b4fc,#4338ca)", needs:[], desc:"Earbuds flagship Samsung dengan audio Hi-Fi.", compatible:["samsung-s24-ultra","samsung-a55"] },
  { id:"charger-65w", name:"Charger GaN 65W", spec:"USB-C · Fast Charging", brand:"Xiaomi", category:"Charger", price:349000, rating:4.8, reviews:1204, gradient:"linear-gradient(160deg,#6ee7b7,#065f46)", needs:["Budget"], desc:"Satu charger buat HP, tablet, sampai laptop ringan.", compatible:["rog-phone-8","poco-x6-pro","samsung-a55"] },
  { id:"ipad-air", name:"iPad Air M2", spec:"128GB · Wi-Fi", brand:"Apple", category:"Tablet", price:10999000, rating:4.9, reviews:203, gradient:"linear-gradient(160deg,#93c5fd,#1e40af)", needs:["Flagship"], desc:"Tablet tipis bertenaga M2 buat kerja dan gambar.", compatible:["charger-20w"] },
  { id:"galaxy-watch", name:"Galaxy Watch 6", spec:"44mm · Bluetooth", brand:"Samsung", category:"Smartwatch", price:3999000, rating:4.6, reviews:176, gradient:"linear-gradient(160deg,#fda4af,#881337)", needs:["BateraiAwet"], desc:"Pantau kesehatan dan olahraga dari pergelangan tangan.", compatible:["samsung-s24-ultra","samsung-a55"] }
];

const CATEGORIES = [
  { name:"Smartphones", query:"smartphone", desc:"Smartphone terbaru dari brand ternama", gradient:"linear-gradient(135deg,#8b5cf6,#4c1d95)" },
  { name:"Earbuds", query:"earbuds", desc:"Suara premium, tanpa kabel", gradient:"linear-gradient(135deg,#c4b5fd,#7c3aed)" },
  { name:"Smartwatches", query:"smartwatch", desc:"Tetap terhubung setiap saat", gradient:"linear-gradient(135deg,#fda4af,#be123c)" },
  { name:"Accessories", query:"aksesoris", desc:"Aksesoris penting buat perangkatmu", gradient:"linear-gradient(135deg,#6ee7b7,#047857)" },
  { name:"Tablets", query:"tablet", desc:"Portabel, produktif, bertenaga", gradient:"linear-gradient(135deg,#93c5fd,#1d4ed8)" }
];

// ---------- STATE ----------
let cart = JSON.parse(localStorage.getItem("mobistore-cart") || "{}");
let currentList = [...PRODUCTS];
let whyMap = {};

const $ = (s) => document.querySelector(s);
const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const byId = (id) => PRODUCTS.find(p => p.id === id);

// ---------- PENCARIAN SEMANTIK ----------
function semanticSearch(raw) {
  const q = " " + raw.toLowerCase().trim() + " ";
  const understood = [];
  const concepts = new Set(), needs = new Set(), brands = new Set();
  let maxPrice = null;

  for (const [word, concept] of Object.entries(ONTOLOGY.synonyms)) {
    if (q.includes(word)) {
      if (["Apple","Samsung","Xiaomi","Google","ASUS ROG"].includes(concept)) brands.add(concept);
      else concepts.add(concept);
      understood.push(`“${word}” → ${concept}`);
    }
  }
  for (const [word, need] of Object.entries(ONTOLOGY.needs)) {
    if (q.includes(word)) { needs.add(need); understood.push(`“${word}” → kebutuhan ${need}`); }
  }
  if (needs.has("Budget")) { maxPrice = 6000000; understood.push("murah → harga ≤ Rp6.000.000 (atau aksesoris)"); }

  // Relasi kompatibel: "aksesoris iPhone" -> aksesoris yang kompatibelDengan produk Apple
  const wantAccessoryForBrand = concepts.has("Aksesoris") && brands.size > 0;

  const scored = PRODUCTS.map(p => {
    const chain = ancestorsOf(p.category);
    // Filter keras supaya hasil tidak melebar ke mana-mana
    if (wantAccessoryForBrand) {
      const targets = (p.compatible || []).map(byId).filter(Boolean);
      if (!chain.includes("Aksesoris") || !targets.some(t => brands.has(t.brand))) return null;
    } else if (concepts.has("Aksesoris") && !concepts.has("Smartphone")) {
      if (!chain.includes("Aksesoris")) return null;
    } else if (concepts.has("Smartphone")) {
      if (!chain.includes("Smartphone")) return null;
    }
    if (needs.has("Gaming") && !(p.needs.includes("Gaming") || p.category === "Gaming")) return null;
    if (needs.has("Kamera") && !(p.needs.includes("Kamera") || p.category === "Kamera")) return null;
    if (needs.has("Budget") && concepts.has("Smartphone") && p.price > 6000000) return null;

    let score = 0; const why = [];
    for (const c of concepts) if (chain.includes(c)) { score += 3; why.push(`${p.category} termasuk ${c}`); }
    for (const n of needs) if (p.needs.includes(n)) { score += 3; why.push(`cocok untuk ${n}`); }
    if (brands.has(p.brand) && !wantAccessoryForBrand) { score += 2; why.push(`brand ${p.brand}`); }
    if (wantAccessoryForBrand && chain.includes("Aksesoris")) {
      const targets = (p.compatible || []).map(byId).filter(Boolean);
      if (targets.some(t => brands.has(t.brand))) { score += 5; why.push(`kompatibel dengan ${[...brands].join("/")}`); }
    }
    if (maxPrice && p.price <= maxPrice) { score += 2; why.push("masuk budget"); }
    if (p.name.toLowerCase().split(" ").some(w => w.length > 2 && q.includes(w))) score += 2;
    return { p, score, why };
  }).filter(x => x && x.score > 0).sort((a, b) => b.score - a.score);

  whyMap = Object.fromEntries(scored.map(x => [x.p.id, x.why]));
  return { results: scored.map(x => x.p), understood: [...new Set(understood)] };
}

// ---------- RENDER ----------
function stars(r, n) { return `<span class="stars">${"★".repeat(Math.round(r))} <span>${r} (${n})</span></span>`; }

function productCard(p) {
  const isPhone = ancestorsOf(p.category).includes("Smartphone") || p.category === "Tablet";
  const visual = isPhone
    ? `<div class="mini-phone"><div class="mini-screen" style="background:${p.gradient}"></div></div>`
    : `<div class="acc-shape">${p.category}</div>`;
  const why = whyMap[p.id]?.length ? `<div class="why">Kenapa muncul: ${whyMap[p.id].join(" · ")}</div>` : "";
  return `<article class="product-card">
    <div class="product-visual" style="background:linear-gradient(180deg,#f5f3ff,#ede9fe)" data-open="${p.id}">
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}${visual}
    </div>
    <h3 data-open="${p.id}">${p.name}</h3>
    <p class="spec">${p.spec}</p>
    ${stars(p.rating, p.reviews)}
    <div class="price-row"><span class="price">${rupiah(p.price)}</span>
      <button class="add-btn" data-add="${p.id}" aria-label="Tambah ${p.name} ke keranjang">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 7h15l-1.5 9h-12z"/><path d="M6 7 5 3H2"/><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/></svg>
      </button></div>
    ${why}
  </article>`;
}

function renderProducts(list, info) {
  currentList = list;
  $("#productGrid").innerHTML = list.map(productCard).join("");
  $("#emptyState").hidden = list.length > 0;
  $("#resultInfo").textContent = info || `Menampilkan ${list.length} produk`;
}

function renderCategories() {
  $("#categoryGrid").innerHTML = CATEGORIES.map(c => `
    <button class="category-card" data-q="${c.query}">
      <div class="cat-visual" style="background:${c.gradient}">${c.name.toUpperCase()}</div>
      <h3>${c.name}</h3><p>${c.desc}</p><span>SHOP NOW →</span>
    </button>`).join("");
}

function renderBrands() {
  const brands = [...new Set(PRODUCTS.map(p => p.brand))];
  $("#brandFilter").innerHTML = `<option value="">Semua Brand</option>` + brands.map(b => `<option>${b}</option>`).join("");
}

// ---------- KERANJANG ----------
function saveCart() { localStorage.setItem("mobistore-cart", JSON.stringify(cart)); }
function cartCount() { return Object.values(cart).reduce((a, b) => a + b, 0); }
function renderCart() {
  $("#cartCount").textContent = cartCount();
  const items = Object.entries(cart).map(([id, qty]) => ({ p: byId(id), qty })).filter(x => x.p);
  $("#cartItems").innerHTML = items.length ? items.map(({ p, qty }) => `
    <div class="cart-item"><div><b>${p.name}</b><span>${rupiah(p.price)} × ${qty}</span></div>
      <div class="qty"><button data-dec="${p.id}">−</button><b>${qty}</b><button data-inc="${p.id}">+</button></div>
    </div>`).join("")
    : `<p style="color:var(--muted)">Keranjang masih kosong. Yuk pilih produknya.</p>`;
  $("#cartTotal").textContent = rupiah(items.reduce((s, x) => s + x.p.price * x.qty, 0));
}
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1; saveCart(); renderCart();
  toast(`${byId(id).name} masuk keranjang`);
}
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(t._timer); t._timer = setTimeout(() => t.hidden = true, 2400);
}

// ---------- MODAL DETAIL + REKOMENDASI ONTOLOGI ----------
function openProduct(id) {
  const p = byId(id); if (!p) return;
  const chain = ancestorsOf(p.category).join(" → ");
  const reco = (p.compatible || []).map(byId).filter(Boolean);
  $("#modalContent").innerHTML = `
    <span class="pill">${p.category}</span>
    <h3>${p.name}</h3>
    <p class="spec">${p.spec} · ${p.brand}</p>
    ${stars(p.rating, p.reviews)}
    <p style="color:#4b5563;line-height:1.65">${p.desc}</p>
    <ul>
      <li>Posisi di ontologi: <b>${chain}</b></li>
      ${p.needs.length ? `<li>Cocok untuk: <b>${p.needs.join(", ")}</b></li>` : ""}
      <li>Harga: <b>${rupiah(p.price)}</b></li>
    </ul>
    <button class="btn btn-primary full" data-add="${p.id}">Tambah ke Keranjang</button>
    ${reco.length ? `<div class="reco"><h4>Terhubung lewat ontologi (kompatibel / pasangan):</h4>
      ${reco.map(r => `<button data-open="${r.id}"><b>${r.name}</b> — ${rupiah(r.price)}<br><small>relasi: kompatibelDengan</small></button>`).join("")}</div>` : ""}`;
  $("#modalBackdrop").hidden = false;
}

// ---------- EVENTS ----------
function doSearch(q) {
  const query = (q ?? $("#searchInput").value).trim();
  if (!query) { resetSearch(); return; }
  $("#searchInput").value = query;
  const { results, understood } = semanticSearch(query);
  const ex = $("#searchExplain");
  ex.hidden = false;
  ex.innerHTML = `<b>Mesin memahami:</b> ${understood.length ? understood.join(" · ") : "kata kunci produk"}.
    Hasil diurutkan dari yang paling nyambung maknanya, bukan cuma kata yang sama.`;
  renderProducts(results, `Hasil pencarian semantik “${query}”: ${results.length} produk`);
  document.querySelector("#produk").scrollIntoView({ behavior: "smooth" });
}
function resetSearch() {
  $("#searchInput").value = ""; $("#searchExplain").hidden = true; whyMap = {};
  $("#brandFilter").value = "";
  renderProducts([...PRODUCTS]);
}

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]"); if (add) { addToCart(add.dataset.add); return; }
  const open = e.target.closest("[data-open]"); if (open) { openProduct(open.dataset.open); return; }
  const q = e.target.closest("[data-q]"); if (q) { doSearch(q.dataset.q); return; }
  const inc = e.target.closest("[data-inc]"); if (inc) { cart[inc.dataset.inc]++; saveCart(); renderCart(); return; }
  const dec = e.target.closest("[data-dec]"); if (dec) {
    const id = dec.dataset.dec; cart[id]--; if (cart[id] <= 0) delete cart[id];
    saveCart(); renderCart();
  }
});
$("#searchBtn").addEventListener("click", () => doSearch());
$("#searchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") doSearch(); });
$("#resetBtn").addEventListener("click", resetSearch);
$("#searchToggle").addEventListener("click", () => { $("#searchInput").focus(); $("#semantik").scrollIntoView({ behavior: "smooth" }); });

$("#brandFilter").addEventListener("change", (e) => {
  whyMap = {};
  renderProducts(e.target.value ? PRODUCTS.filter(p => p.brand === e.target.value) : [...PRODUCTS]);
});
$("#sortSelect").addEventListener("change", (e) => {
  const list = [...currentList];
  const v = e.target.value;
  if (v === "murah") list.sort((a, b) => a.price - b.price);
  if (v === "mahal") list.sort((a, b) => b.price - a.price);
  if (v === "rating") list.sort((a, b) => b.rating - a.rating);
  if (v === "populer") list.sort((a, b) => b.reviews - a.reviews);
  renderProducts(list);
});

function toggleCart(open) {
  $("#cartDrawer").classList.toggle("open", open);
  $("#drawerBackdrop").hidden = !open;
}
$("#cartBtn").addEventListener("click", () => toggleCart(true));
$("#closeCart").addEventListener("click", () => toggleCart(false));
$("#drawerBackdrop").addEventListener("click", () => toggleCart(false));
$("#checkoutBtn").addEventListener("click", () => {
  if (!cartCount()) { toast("Keranjang masih kosong"); return; }
  toast("Demo checkout: pesananmu tercatat. Terima kasih!");
  cart = {}; saveCart(); renderCart(); toggleCart(false);
});
$("#closeModal").addEventListener("click", () => $("#modalBackdrop").hidden = true);
$("#modalBackdrop").addEventListener("click", (e) => { if (e.target.id === "modalBackdrop") e.target.hidden = true; });
$("#newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#newsletterMsg").textContent = "Berhasil daftar. Info promo akan dikirim ke emailmu.";
  e.target.reset();
});

// ---------- INIT ----------
renderCategories();
renderBrands();
renderProducts([...PRODUCTS]);
renderCart();
