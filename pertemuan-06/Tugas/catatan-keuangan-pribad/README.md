# DompetKu — Catatan Keuangan Pribadi

DompetKu merupakan aplikasi pencatatan keuangan pribadi berbasis web yang dikembangkan menggunakan React.js dan Vite. Aplikasi ini membantu pengguna mencatat pemasukan dan pengeluaran, memantau saldo, mengelola riwayat transaksi, serta melihat laporan keuangan berdasarkan periode tertentu.

## Fitur Utama

- **Dashboard Keuangan:** Menampilkan total pemasukan, pengeluaran, saldo, dan ringkasan transaksi.
- **Pencatatan Transaksi:** Menambahkan transaksi pemasukan dan pengeluaran.
- **Edit dan Hapus Transaksi:** Memperbarui atau menghapus transaksi yang sudah tersimpan.
- **Pencarian Transaksi:** Mencari transaksi berdasarkan deskripsi.
- **Filter Transaksi:** Menyaring data berdasarkan jenis, kategori, bulan, dan tahun.
- **Laporan Bulanan:** Menampilkan ringkasan pemasukan dan pengeluaran berdasarkan periode.
- **Penyimpanan Otomatis:** Menyimpan data transaksi menggunakan LocalStorage.

## Teknologi

| Teknologi | Kegunaan |
|---|---|
| React.js | Membangun antarmuka aplikasi |
| Vite | Development server dan build tool |
| JavaScript | Logika aplikasi |
| CSS | Pengaturan tampilan |
| LocalStorage | Penyimpanan data transaksi |
| Git & GitHub | Version control |
| Vercel | Deployment aplikasi |

## Struktur Data

Setiap transaksi memiliki atribut:

- `id`: Identitas unik transaksi.
- `type`: Jenis transaksi (`income` atau `expense`).
- `description`: Deskripsi transaksi.
- `category`: Kategori transaksi.
- `amount`: Nominal transaksi.
- `date`: Tanggal transaksi.

Data disimpan pada browser menggunakan LocalStorage dengan key `dompetku-transactions`.

## Persyaratan Sistem

Sebelum menjalankan aplikasi, pastikan perangkat telah memiliki:

- Node.js dan npm.
- Git.
- Visual Studio Code atau editor kode lainnya.

## Instalasi dan Menjalankan Proyek

1. Clone repository:

   ```bash
   git clone URL_REPOSITORY
   ```

2. Masuk ke folder proyek:

   ```bash
   cd catatan-keuangan-pribad
   ```

3. Instal dependensi:

   ```bash
   npm install
   ```

4. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

5. Buka alamat lokal yang ditampilkan oleh Vite pada terminal.

## Build Production

Untuk membuat hasil build aplikasi, jalankan:

```bash
npm run build
```

Hasil build akan disimpan dalam folder `dist`.

## Dokumentasi Proyek

Beberapa dokumen pendukung pengembangan:

- `PRD.md`: Spesifikasi kebutuhan dan fitur aplikasi.
- `RULES.md`: Aturan teknis pengembangan aplikasi.
- `AGENTS.md`: Instruksi dan pedoman bagi coding agent.

## Penyimpanan Data

DompetKu menggunakan LocalStorage sehingga data transaksi tersimpan pada browser yang digunakan. Aplikasi ini belum menggunakan database server dan belum mendukung sinkronisasi data antarperangkat.

## Pengembangan

Pengembangan aplikasi dilakukan secara bertahap menggunakan Git dan GitHub dengan pendekatan feature branch dan Pull Request. Setiap fitur diuji sebelum digabungkan ke branch utama.

## Deployment

Aplikasi direncanakan untuk dipublikasikan melalui Vercel. Tautan Production akan ditambahkan setelah proses deployment berhasil.

---

**DompetKu — Catat Keuangan, Kelola Masa Depan.**