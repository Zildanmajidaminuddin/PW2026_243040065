
# RULES.md
# ATURAN PENGEMBANGAN APLIKASI DOMPETKU

## 1. Tujuan Aturan

Dokumen ini menjadi pedoman teknis bagi developer dan 
coding agent selama mengembangkan aplikasi DompetKu.

Seluruh implementasi wajib mengikuti spesifikasi yang
telah ditetapkan dalam PRD.md.

## 2. Teknologi yang Digunakan

1. React.js sebagai library antarmuka.
2. Vite sebagai development server dan build tool.
3. JavaScript JSX untuk penulisan komponen.
4. CSS untuk pengaturan tampilan.
5. Browser Local Storage untuk penyimpanan transaksi.
6. Git dan GitHub untuk version control.
7. Vercel untuk deployment aplikasi.

## 3. Aturan Struktur Proyek

1. Komponen utama aplikasi disimpan dalam folder src.
2. Komponen yang digunakan berulang disimpan dalam src/components.
3. File utama aplikasi menggunakan App.jsx.
4. File utama styling menggunakan App.css.
5. File entry point menggunakan main.jsx.
6. Jangan menyimpan komponen aplikasi di folder public.
7. Gunakan nama file yang jelas dan konsisten.

## 4. Aturan Struktur Data

Setiap transaksi harus menggunakan properti:

- id
- type
- description
- category
- amount
- date

Ketentuan:

1. id harus unik.
2. type hanya boleh income atau expense.
3. description berupa teks.
4. category harus sesuai kategori pada PRD.
5. amount harus berupa angka positif.
6. date menggunakan format YYYY-MM-DD.
7. Jangan mengubah nama properti tanpa memperbarui PRD.

## 5. Aturan React dan JavaScript

1. Gunakan Functional Components.
2. Gunakan React Hooks sesuai kebutuhan.
3. Gunakan useState untuk mengelola state.
4. Gunakan useEffect untuk sinkronisasi Local Storage.
5. Gunakan useMemo jika diperlukan untuk perhitungan.
6. Gunakan key unik pada elemen hasil map.
7. Hindari manipulasi DOM secara langsung.
8. Jangan memodifikasi state secara langsung.
9. Gunakan map, filter, dan spread operator untuk perubahan data.
10. Hindari duplikasi kode dan logika yang tidak diperlukan.

## 6. Aturan Penyimpanan Data

1. Gunakan Local Storage.
2. Gunakan key dompetku-transactions.
3. Gunakan JSON.stringify untuk menyimpan data.
4. Gunakan JSON.parse untuk membaca data.
5. Tangani kesalahan saat membaca data.
6. Simpan perubahan transaksi secara otomatis.
7. Jangan menghapus seluruh data tanpa tindakan pengguna.
8. Jangan mengklaim data tersimpan di server.

## 7. Aturan Validasi

1. Deskripsi wajib diisi.
2. Deskripsi minimal 3 karakter.
3. Deskripsi maksimal 60 karakter.
4. Nominal harus berupa angka positif.
5. Nominal maksimal Rp1.000.000.000.
6. Tanggal wajib valid.
7. Kategori wajib dipilih.
8. Validasi harus dilakukan sebelum transaksi disimpan.
9. Pesan kesalahan harus mudah dimengerti.

## 8. Aturan Perhitungan

1. Pemasukan hanya menghitung transaksi income.
2. Pengeluaran hanya menghitung transaksi expense.
3. Saldo dihitung dengan rumus pemasukan dikurangi pengeluaran.
4. Semua perhitungan berasal dari data transaksi.
5. Jangan menggunakan angka saldo statis.
6. Edit dan hapus harus memperbarui ringkasan.
7. Ringkasan filter hanya menghitung data yang sedang ditampilkan.

## 9. Aturan Desain Antarmuka

1. Gunakan bahasa Indonesia.
2. Gunakan desain yang sederhana dan modern.
3. Tampilan harus responsif.
4. Gunakan format mata uang Rupiah.
5. Bedakan pemasukan dan pengeluaran secara visual.
6. Gunakan tombol dengan fungsi yang jelas.
7. Tampilkan pesan ketika data kosong.
8. Sediakan konfirmasi sebelum menghapus transaksi.
9. Pastikan teks mudah dibaca.

## 10. Aturan Keamanan

1. Jangan menyimpan password atau token rahasia dalam repository.
2. Jangan mengunggah file .env yang berisi rahasia.
3. Jangan menampilkan data sensitif pengguna.
4. Jangan menggunakan data pengguna tanpa persetujuan.
5. Jangan menyimpan informasi keuangan ke layanan eksternal tanpa kebutuhan dan persetujuan.

## 11. Aturan Git dan GitHub

1. Branch utama menggunakan nama main.
2. Jangan mengembangkan fitur langsung di main.
3. Setiap fitur dikembangkan melalui feature branch.
4. Gunakan nama branch sesuai fungsi fitur.
5. Gunakan commit message yang jelas.
6. Jalankan pengujian sebelum commit.
7. Setiap fitur diajukan melalui Pull Request.
8. Periksa perubahan pada Files changed sebelum merge.
9. Lakukan git pull setelah PR berhasil di-merge.
10. Selesaikan merge conflict tanpa meninggalkan penanda konflik.
11. Jangan melakukan force push tanpa alasan dan persetujuan.

## 12. Aturan Pengujian

Sebelum fitur dinyatakan selesai:

1. Jalankan npm run dev.
2. Uji fungsi yang dikembangkan.
3. Uji validasi input.
4. Periksa penyimpanan Local Storage.
5. Periksa tampilan responsif.
6. Periksa browser console.
7. Jalankan npm run build.
8. Perbaiki error sebelum melakukan push.

## 13. Aturan Deployment

1. Gunakan Vercel.
2. Build Command adalah npm run build.
3. Output Directory adalah dist.
4. Preview Deployment harus diperiksa sebelum merge.
5. Production Deployment harus berhasil.
6. Production URL harus dapat diakses publik.

## 14. Kepatuhan terhadap PRD

Setiap implementasi harus sesuai dengan PRD.md.

Jika terdapat kebutuhan baru:
1. Identifikasi perubahan kebutuhan.
2. Perbarui PRD terlebih dahulu.
3. Periksa dampaknya terhadap fitur lain.
4. Implementasikan setelah spesifikasi disetujui.
5. Perbarui pengujian yang berkaitan.

Tidak boleh menghilangkan fitur yang telah selesai
tanpa alasan yang jelas.
