# WORKTRACK — Project Detail Page

Paket ini berisi halaman detail proyek WORKTRACK dengan gaya visual yang mengikuti referensi halaman DT-INVENTARIS di website portofolio.

## Struktur folder

- `index.html` — halaman detail proyek.
- `css/style.css` — seluruh styling halaman detail.
- `js/main.js` — logika tema terang/gelap, menu mobile, dan tahun footer.
- `assets/` — folder aset tambahan (disiapkan jika ingin menambahkan screenshot).
- `demo/WORKTRACK/` — salinan aplikasi demo WORKTRACK yang diberikan, disertakan agar tombol Live Demo langsung berfungsi.

## Menjalankan secara lokal

Buka `index.html` melalui browser atau gunakan Live Server dari Visual Studio Code.

Tombol **Lihat Live Demo** membuka `demo/WORKTRACK/index.html`. Tombol **Kembali ke Portofolio** mengarah ke:
https://ilyastaufiqur.netlify.app/

## Integrasi ke website portofolio

Salin folder `WORKTRACK-Project-Detail` ke direktori `project/` pada source website portofolio. Contoh hasil:

`project/WORKTRACK-Project-Detail/index.html`

Pastikan seluruh isi folder ikut diunggah, termasuk folder `demo/WORKTRACK/`, `css/`, dan `js/`.

Jika ingin memakai slug URL yang lebih rapi, ubah nama folder menjadi `worktrack-project-detail`. Link demo dan aset menggunakan path relatif sehingga tetap berfungsi selama struktur folder tidak diubah.

## Catatan konten

- Isi fitur dan teknologi disusun berdasarkan source code dan README aplikasi WORKTRACK.
- Ilustrasi dashboard dan galeri dibuat menggunakan HTML/CSS sebagai visual konseptual, bukan screenshot aktual aplikasi.
- Aplikasi demo disertakan tanpa perubahan source code.
- WORKTRACK menggunakan LocalStorage browser; data tidak otomatis tersinkronisasi antarperangkat.
