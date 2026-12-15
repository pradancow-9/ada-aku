# Ada Aku
Direktori lomba dan beasiswa untuk mahasiswa D3/S1. HTML/CSS/JS biasa, tanpa build.

## Struktur
index.html, peluang.html, detail.html, artikel.html, admin.html, css/style.css, js/{data,app,pages}.js, assets/, vercel.json, netlify.toml, .nojekyll

## Menjalankan
Buka index.html langsung, atau `python3 -m http.server` lalu buka http://localhost:8000.

## Demo admin
admin.html — username `admin`, password `adaaku123`. Login ini hanya demo, bukan autentikasi yang aman.

## Penyimpanan
Data di localStorage, hanya terlihat di browser dan origin tempat perubahan dibuat. Via file:// data contoh tetap tampil meski penyimpanan dibatasi. Gunakan server statis agar halaman publik dan admin berbagi data.

## Deploy
- **Vercel**: impor repo, tanpa build command (cleanUrls aktif).
- **Netlify**: impor repo; publish directory = root (netlify.toml).
- **GitHub Pages**: push ke repo → Settings → Pages → Deploy from a branch → pilih branch `main` dan folder `/(root)` → Save. Semua path relatif, jadi jalan di username.github.io/<repo>/.
