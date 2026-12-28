# MobiStore — Toko Online Semantik

Website toko online smartphone dengan UI/UX modern (ungu, bersih, responsif)
dan **pencarian semantik berbasis ontologi**. Dibuat dengan HTML, CSS, dan
JavaScript murni — **tanpa database**, semua data produk ada di `app.js`.

## Cara mencoba

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## Fitur

- Beranda ala e-commerce: hero, kategori, produk unggulan, promo, footer
- **Pencarian semantik**: cari pakai bahasa sehari-hari, misalnya
  `hp gaming murah`, `aksesoris iPhone`, `kamera bagus`, `baterai awet`.
  Mesin memetakan kata ke konsep ontologi (kelas, subkelas, relasi
  `kompatibelDengan`, kebutuhan) dan menjelaskan kenapa tiap produk muncul.
- Filter brand, urutkan harga/rating, detail produk + rekomendasi terhubung
- Keranjang belanja (tersimpan di localStorage), checkout demo
- Data terstruktur Schema.org (JSON-LD) — web semantik untuk mesin pencari

## Ontologi di balik layar

```text
Flagship  -> subclassDari -> Smartphone -> subclassDari -> Produk
Gaming    -> subclassDari -> Smartphone
Casing    -> subclassDari -> Aksesoris
CasingMagSafe -> kompatibelDengan -> iPhone15ProMax
ROGPhone8     -> cocokUntuk -> Gaming
```

Struktur file: `index.html` (tampilan), `style.css` (gaya), `app.js`
(data produk + ontologi + logika pencarian & keranjang).
