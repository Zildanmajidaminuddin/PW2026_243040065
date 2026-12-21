
# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# DOMPETKU — CATATAN KEUANGAN PRIBADI

**Versi:** 1.0  
**Status:** Draft Pengembangan  
**Jenis Aplikasi:** Web Application  
**Teknologi:** React.js, Vite, JavaScript, CSS  
**Penyimpanan:** Local Storage  

---

## 1. Latar Belakang

Pengelolaan keuangan pribadi merupakan salah satu kegiatan
penting untuk menjaga kestabilan kondisi keuangan. Namun,
pencatatan pemasukan dan pengeluaran secara manual sering
menyebabkan pengguna kesulitan mengetahui jumlah saldo,
mengelompokkan pengeluaran, dan mengevaluasi penggunaan uang.

DompetKu dikembangkan sebagai aplikasi berbasis web yang
membantu pengguna mencatat dan mengelola transaksi keuangan
pribadi secara praktis, terstruktur, dan mudah digunakan.

## 2. Tujuan Produk

1. Mempermudah pencatatan pemasukan dan pengeluaran.
2. Menampilkan saldo secara otomatis berdasarkan transaksi.
3. Mengelompokkan transaksi berdasarkan kategori.
4. Menyediakan pencarian dan filter transaksi.
5. Menampilkan ringkasan kondisi keuangan.
6. Menyimpan data transaksi secara otomatis pada browser.

## 3. Target Pengguna

- Mahasiswa yang ingin mengelola uang saku.
- Individu yang ingin mencatat pengeluaran sehari-hari.
- Pengguna yang membutuhkan aplikasi keuangan sederhana.

## 4. Ruang Lingkup Produk

### 4.1 Dashboard Keuangan

Dashboard menampilkan:
- Total saldo.
- Total pemasukan.
- Total pengeluaran.
- Jumlah seluruh transaksi.
- Ringkasan transaksi terbaru.

### 4.2 Pencatatan Transaksi

Pengguna dapat menambahkan transaksi dengan informasi:
- Jenis transaksi.
- Deskripsi transaksi.
- Kategori.
- Nominal.
- Tanggal transaksi.

Jenis transaksi terdiri dari:
- Pemasukan (income).
- Pengeluaran (expense).

### 4.3 Pengelolaan Transaksi

Pengguna dapat:
- Melihat seluruh riwayat transaksi.
- Mengubah transaksi yang telah disimpan.
- Menghapus transaksi dengan konfirmasi.
- Melihat perubahan saldo secara otomatis.

### 4.4 Pencarian dan Filter

Aplikasi menyediakan:
- Search berdasarkan deskripsi transaksi.
- Search berdasarkan kategori.
- Filter jenis transaksi.
- Filter kategori.
- Filter bulan dan tahun.
- Tombol reset filter.

### 4.5 Laporan Keuangan

Aplikasi menampilkan:
- Total pemasukan.
- Total pengeluaran.
- Saldo akhir.
- Ringkasan transaksi berdasarkan hasil filter.

## 5. Kategori Transaksi

### Kategori Pemasukan
- Uang Saku
- Gaji
- Beasiswa
- Hadiah
- Usaha
- Lainnya

### Kategori Pengeluaran
- Makanan
- Transportasi
- Pendidikan
- Belanja
- Tagihan
- Hiburan
- Kesehatan
- Lainnya

## 6. Spesifikasi Struktur Data

Setiap transaksi wajib menggunakan struktur berikut:

```json
{
  "id": "tx-unique-id",
  "type": "income",
  "description": "Uang saku bulanan",
  "category": "Uang Saku",
  "amount": 1500000,
  "date": "2026-12-20"
}
```

| Properti | Tipe Data | Keterangan |
|---|---|---|
| id | String | Identitas unik transaksi |
| type | String | income atau expense |
| description | String | Deskripsi transaksi |
| category | String | Kategori transaksi |
| amount | Number | Nominal transaksi |
| date | String | Tanggal format YYYY-MM-DD |

Ketentuan:
- ID harus unik.
- Deskripsi minimal 3 dan maksimal 60 karakter.
- Nominal harus berupa angka positif.
- Nominal maksimal Rp1.000.000.000.
- Tanggal wajib valid.
- Kategori harus sesuai jenis transaksi.

## 7. Aturan Perhitungan

**Total Pemasukan**

Jumlah seluruh transaksi dengan jenis income.

**Total Pengeluaran**

Jumlah seluruh transaksi dengan jenis expense.

**Total Saldo**

Total Saldo = Total Pemasukan - Total Pengeluaran.

Seluruh perhitungan harus berasal dari data transaksi,
bukan menggunakan angka statis.

## 8. Penyimpanan Data

Aplikasi menggunakan browser Local Storage dengan key:

`dompetku-transactions`

Ketentuan:
1. Data disimpan otomatis setelah transaksi berubah.
2. Data tetap tersedia setelah halaman di-refresh.
3. Data dapat dibaca kembali saat aplikasi dibuka.
4. Aplikasi menangani data yang tidak valid tanpa crash.
5. Data hanya tersimpan pada browser dan perangkat pengguna.

## 9. Kriteria Penerimaan (Acceptance Criteria)

### A. Fungsionalitas

1. Pengguna dapat menambahkan pemasukan.
2. Pengguna dapat menambahkan pengeluaran.
3. Pengguna dapat mengedit transaksi.
4. Pengguna dapat menghapus transaksi.
5. Pengguna dapat mencari transaksi.
6. Pengguna dapat menggunakan filter transaksi.
7. Pengguna dapat mereset seluruh filter.
8. Dashboard memperbarui saldo secara otomatis.
9. Data tetap tersedia setelah halaman di-refresh.

### B. Validasi

1. Deskripsi kosong harus ditolak.
2. Deskripsi kurang dari 3 karakter harus ditolak.
3. Deskripsi lebih dari 60 karakter harus ditolak.
4. Nominal nol atau negatif harus ditolak.
5. Nominal melebihi Rp1.000.000.000 harus ditolak.
6. Tanggal tidak valid harus ditolak.
7. Kategori wajib dipilih.

### C. Perhitungan

1. Pemasukan merupakan jumlah seluruh transaksi income.
2. Pengeluaran merupakan jumlah seluruh transaksi expense.
3. Saldo merupakan pemasukan dikurangi pengeluaran.
4. Edit dan hapus memperbarui saldo.
5. Ringkasan filter sesuai transaksi yang ditampilkan.

### D. Kualitas Aplikasi

1. Aplikasi dapat dijalankan menggunakan npm run dev.
2. Aplikasi berhasil menjalankan npm run build.
3. Tidak terdapat error JavaScript pada fitur utama.
4. Tampilan responsif pada desktop dan ponsel.
5. Data transaksi konsisten pada seluruh komponen.
6. Aplikasi dapat diakses melalui Vercel.

## 10. Rencana Pengujian

| Kode | Skenario | Hasil yang Diharapkan |
|---|---|---|
| TC01 | Tambah pemasukan | Data tersimpan |
| TC02 | Tambah pengeluaran | Data tersimpan |
| TC03 | Deskripsi kosong | Validasi muncul |
| TC04 | Nominal negatif | Data ditolak |
| TC05 | Edit transaksi | Data diperbarui |
| TC06 | Hapus transaksi | Data terhapus setelah konfirmasi |
| TC07 | Refresh browser | Data tetap tersedia |
| TC08 | Pencarian transaksi | Hasil sesuai kata kunci |
| TC09 | Filter kategori | Hasil sesuai kategori |
| TC10 | Filter bulan | Hasil sesuai bulan |
| TC11 | Reset filter | Seluruh data kembali tampil |
| TC12 | Perhitungan saldo | Hasil sesuai rumus |

## 11. Rencana Pengembangan GitHub

Pengembangan dilakukan menggunakan tiga feature branch:

| Pull Request | Feature Branch | Ruang Lingkup |
|---|---|---|
| PR 1 | feature/dashboard-transaksi | Dashboard dan pencatatan transaksi |
| PR 2 | feature/edit-hapus-transaksi | Edit, hapus, dan validasi |
| PR 3 | feature/pencarian-laporan | Search, filter, dan laporan |

Setiap Pull Request wajib memiliki:
- Deskripsi perubahan.
- Daftar fitur yang dikembangkan.
- Hasil pengujian.
- Preview URL Vercel.
- Review sebelum merge ke main.

Setelah merge, lakukan git pull untuk menyinkronkan
perubahan repository remote ke komputer lokal.

## 12. Deployment

Aplikasi akan menggunakan Vercel dengan konfigurasi:

- Framework Preset: Vite.
- Build Command: npm run build.
- Output Directory: dist.
- Preview Deployment untuk setiap Pull Request.
- Production Deployment setelah merge ke main.

Production URL harus dapat diakses secara publik.

## 13. Batasan Produk

1. Aplikasi versi awal tidak menggunakan login.
2. Tidak menggunakan database server.
3. Data disimpan menggunakan Local Storage.
4. Data tidak tersinkronisasi otomatis antarperangkat.
5. Aplikasi digunakan untuk pencatatan keuangan pribadi,
   bukan sebagai layanan perbankan.
