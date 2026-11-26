# WORKTRACK — Work Monitoring & Administration System

Aplikasi demonstrasi administrasi dan monitoring pekerjaan berbasis HTML, CSS, dan Vanilla JavaScript.

## Fitur
- Dashboard statistik pekerjaan dan ringkasan status
- CRUD data pekerjaan, pencarian, filter, export CSV, dan cetak
- Monitoring progres serta catatan perkembangan
- CRUD data petugas dan penugasan
- Kalender pekerjaan (tanggal mulai dan deadline)
- Daftar deadline: terlambat, hari ini, dan 7 hari ke depan
- Laporan dengan filter periode/status, export CSV, dan cetak ke PDF melalui dialog Print browser
- CRUD kategori pekerjaan
- Riwayat aktivitas
- Pengaturan identitas aplikasi
- Backup dan restore seluruh data dalam JSON
- Reset data aplikasi
- Navigasi multi-page pada tab browser yang sama
- Layout responsif

## Teknologi
- HTML5
- CSS3
- Vanilla JavaScript
- LocalStorage browser

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka folder `WORKTRACK` menggunakan Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server (disarankan), atau buka langsung di browser.
4. Data contoh akan dibuat otomatis pada penggunaan pertama.

## Deploy ke Netlify
1. Ekstrak ZIP.
2. Buka Netlify dan pilih Add new site > Deploy manually.
3. Seret folder `WORKTRACK` (isi folder yang memiliki `index.html`) ke area deploy.
4. Setelah deploy, buka URL Netlify yang diberikan.

## Catatan penyimpanan
Aplikasi tidak menggunakan login dan tidak menggunakan database server. Semua data disimpan pada LocalStorage browser/perangkat yang digunakan. Data tidak otomatis tersinkronisasi ke browser atau perangkat lain. Gunakan menu Pengaturan > Backup Data secara berkala.

## Catatan export
Export CSV dapat dibuka menggunakan Microsoft Excel. Fitur Cetak / PDF menggunakan fitur Print browser; pilih "Save as PDF" pada tujuan printer.
Data pada aplikasi ini diawali dengan data simulasi untuk demonstrasi portfolio. Ganti atau hapus data contoh sebelum digunakan untuk kebutuhan nyata.
