# SIMAGENDA
**Sistem Informasi Administrasi Agenda dan Kegiatan**

Aplikasi administrasi kegiatan lokal berbasis HTML, CSS, dan Vanilla JavaScript. Dibuat untuk demonstrasi portofolio dan dapat disesuaikan untuk instansi, perusahaan, sekolah, universitas, maupun organisasi.

## Menjalankan aplikasi
1. Ekstrak folder ZIP.
2. Buka folder `SIMAGENDA` menggunakan Visual Studio Code.
3. Jalankan `index.html` dengan ekstensi Live Server. Alternatif: jalankan server lokal sederhana dari folder ini.
4. Aplikasi akan menyimpan data pada browser/perangkat yang digunakan.

> Disarankan menggunakan Live Server atau server lokal (localhost), bukan membuka file HTML secara langsung, agar IndexedDB dan fitur penyimpanan dokumen bekerja konsisten.

## Fitur
- Dashboard ringkasan agenda dan tindak lanjut.
- Agenda kegiatan: tambah, edit, hapus, cari, filter, dan arsip.
- Jadwal rapat.
- Kalender bulanan dengan agenda per tanggal.
- Pusat notifikasi lokal dan indikator belum dibaca.
- Undangan dengan nomor surat dan cetak dokumen.
- Daftar hadir peserta.
- Notulen rapat dan cetak dokumen.
- Tindak lanjut keputusan rapat.
- Dokumen pendukung dengan penyimpanan IndexedDB.
- Arsip kegiatan dan pemulihan.
- Pratinjau laporan, ekspor CSV, dan cetak/simpan PDF.
- Kategori dan log aktivitas.
- Identitas organisasi.
- Mode terang, gelap, dan mengikuti sistem perangkat.
- Pengaturan pengingat.
- Backup data dan lampiran dalam satu file JSON; pemulihan backup.

## Struktur multi-page
Setiap modul memiliki dokumen HTML sendiri. Navigasi menggunakan tautan antarfile dan tetap terbuka di tab browser yang sama.

- `index.html`: Dashboard.
- `pages/agenda.html`: Agenda kegiatan.
- `pages/rapat.html`: Jadwal rapat.
- `pages/kalender.html`: Kalender.
- `pages/notifikasi.html`: Pusat notifikasi.
- `pages/undangan.html`: Undangan.
- `pages/hadir.html`: Daftar hadir.
- `pages/notulen.html`: Notulen.
- `pages/tindaklanjut.html`: Tindak lanjut.
- `pages/dokumen.html`: Dokumen kegiatan.
- `pages/arsip.html`: Arsip kegiatan.
- `pages/laporan.html`: Laporan.
- `pages/kategori.html`: Kategori.
- `pages/aktivitas.html`: Log aktivitas.
- `pages/pengaturan.html`: Pengaturan.
- `css/styles.css`: seluruh gaya, responsif, dan aturan cetak.
- `js/app.js`: logika aplikasi, interaksi, CRUD, penyimpanan, notifikasi, kalender, dan laporan. File JavaScript tidak membangun markup halaman.

## Penyimpanan dan batasan
- Data administrasi menggunakan LocalStorage.
- Lampiran menggunakan IndexedDB.
- Data tidak disinkronkan ke perangkat lain dan tidak dikirim ke server.
- Notifikasi dibuat saat aplikasi dibuka/aktif. Tidak ada push notification saat browser tertutup.
- Tidak ada autentikasi/login atau pembagian hak akses. Jangan gunakan untuk menyimpan data sensitif pada perangkat bersama.
- Backup berupa JSON yang mencakup data dan lampiran yang tersimpan. Simpan file backup di lokasi aman.
- Ekspor laporan saat ini menyediakan CSV; PDF dibuat melalui fitur cetak browser. Ekspor XLSX belum disediakan pada versi ini.
- Lampiran maksimal 15 MB per file. Format yang diterima: PDF, DOC/DOCX, XLS/XLSX, PNG, JPG/JPEG, WEBP.
- Dokumen Word/Excel disimpan sebagai lampiran; aplikasi bukan editor dokumen tersebut.
- Penandatanganan dokumen dan tanda tangan daftar hadir dilakukan secara manual setelah dicetak.

## Catatan pengembangan
Versi ini merupakan aplikasi front-end lokal untuk portofolio. Sebelum penggunaan operasional, lakukan pengujian lintas browser, pemeriksaan backup/restore pada data nyata, dan penyesuaian format surat sesuai tata naskah organisasi.
