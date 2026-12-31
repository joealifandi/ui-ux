# Latihan Deploy Web Statis

Web statis sederhana untuk latihan deploy. Isinya tiga file:

- `index.html` untuk isi dan struktur halaman
- `style.css` untuk tampilan
- `script.js` untuk perilaku tombol

## Cara menjalankan di localhost

Masuk ke folder ini, lalu jalankan:

```bash
python3 -m http.server 8000
```

Setelah itu buka `http://localhost:8000` di browser.

Di Windows, perintahnya biasanya:

```powershell
python -m http.server 8000
```

## Cara deploy

1. Upload folder ini ke GitHub.
2. Hubungkan repo GitHub ke Vercel atau Cloudflare Pages.
3. Tekan Deploy. Tidak perlu perintah build karena web ini statis murni.
