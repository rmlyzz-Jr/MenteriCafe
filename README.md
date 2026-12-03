# Portal Cafe – PWA (GitHub Pages)

File ini membungkus Web App Google Apps Script "Portal Cafe" supaya bisa di-*install* di HP/PC seperti aplikasi.

## Isi
- `index.html` – membuka Portal Cafe layar penuh (iframe) + daftar service worker
- `manifest.json` – nama, warna, dan ikon aplikasi
- `sw.js` – service worker (cache file + halaman offline)
- `offline.html` – tampil saat tidak ada internet
- `icons/` – ikon 192 & 512 (biasa dan maskable)

## Cara upload ke GitHub Pages
1. Buka github.com → **New repository** → beri nama, misal `portal-cafe` → **Public** → Create.
2. Klik **Add file → Upload files**, lalu seret SEMUA isi folder ini (termasuk folder `icons`). Klik **Commit changes**.
3. Buka **Settings → Pages**. Di *Source* pilih **Deploy from a branch**, branch **main**, folder **/(root)** → Save.
4. Tunggu 1–2 menit. Alamatnya: `https://USERNAME.github.io/portal-cafe/`

## Cara install
- **Android (Chrome):** buka alamat di atas → menu ⋮ → **Instal aplikasi / Tambahkan ke layar utama**.
- **iPhone (Safari):** tombol Bagikan → **Tambah ke Layar Utama**.
- **PC (Chrome/Edge):** klik ikon install di address bar.

## Catatan
- Di Apps Script, deploy Web App dengan **Who has access: Anyone** supaya tidak diminta login Google di dalam aplikasi.
- `Code.gs` sudah memakai `XFrameOptionsMode.ALLOWALL`, jadi bisa tampil di dalam iframe.
- Kalau URL Web App berubah (deploy baru), ganti `APP_URL` di `index.html`.
- Kalau mengubah file, naikkan versi `CACHE` di `sw.js` (misal `portal-cafe-v2`) supaya HP mengambil versi terbaru.
