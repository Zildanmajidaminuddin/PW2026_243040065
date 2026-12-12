
# Daftar Tugas Mahasiswa

Aplikasi web untuk mencatat, mengelola, mencari, dan memantau penyelesaian tugas kuliah. Project ini dibuat menggunakan Next.js, Prisma ORM, dan Supabase PostgreSQL.

## Fitur Utama

- Dashboard berisi ringkasan jumlah tugas, tugas selesai, dan deadline mendatang.
- Menambahkan tugas baru.
- Menampilkan daftar tugas dari database.
- Mengubah informasi dan status penyelesaian tugas.
- Menghapus tugas.
- Mencari tugas berdasarkan nama tugas atau mata kuliah.
- Validasi input, termasuk penolakan nama tugas yang hanya berisi spasi.
- Pengelompokan tugas berdasarkan deadline dan prioritas.

## Teknologi

- Next.js
- React
- TypeScript
- Prisma ORM
- Supabase PostgreSQL

## Struktur Folder Utama

```text
daftar-tugas-mahasiswa/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── app/
│   │   ├── actions.ts
│   │   ├── page.tsx
│   │   └── TugasForms.tsx
│   └── lib/
│       └── prisma.ts
├── prisma.config.ts
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Model Data

Aplikasi menggunakan model `Tugas` dengan atribut berikut:

| Atribut | Tipe Data | Keterangan |
|---|---|---|
| `id` | `Int` | ID unik yang bertambah otomatis |
| `namaTugas` | `String` | Nama tugas |
| `mataKuliah` | `String` | Nama mata kuliah |
| `deskripsi` | `String` | Detail tugas |
| `deadline` | `DateTime` | Batas waktu pengumpulan |
| `selesai` | `Boolean` | Status penyelesaian tugas |

## Persyaratan

- Node.js dan npm
- Akun Supabase
- Database PostgreSQL pada project Supabase

## Instalasi dan Menjalankan Project

1. Clone repository:

   ```bash
   git clone <URL_REPOSITORY>
   ```

2. Masuk ke folder project:

   ```bash
   cd daftar-tugas-mahasiswa
   ```

3. Instal dependensi:

   ```bash
   npm install
   ```

4. Buat file `.env` di folder utama project dan isi dengan connection string database Supabase:

   ```env
   DATABASE_URL="YOUR_SUPABASE_DATABASE_URL"
   DIRECT_URL="YOUR_SUPABASE_DIRECT_URL"
   ```

   Ganti nilai contoh tersebut dengan connection string milik project Supabase sendiri. Jangan membagikan kredensial database.

5. Generate Prisma Client dan sinkronkan skema database:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

6. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

7. Buka alamat berikut di browser:

   ```text
   http://localhost:3000
   ```

## Cara Menggunakan

1. Buka dashboard untuk melihat ringkasan tugas.
2. Isi formulir untuk menambahkan tugas.
3. Simpan tugas agar data masuk ke database.
4. Gunakan kolom pencarian untuk mencari berdasarkan nama tugas atau mata kuliah.
5. Gunakan fitur ubah untuk memperbarui data atau status tugas.
6. Gunakan fitur hapus jika tugas tidak diperlukan.
7. Periksa bagian deadline dan prioritas untuk menentukan tugas yang perlu dikerjakan lebih dahulu.

## Keamanan dan Konfigurasi

- File `.env` berisi informasi koneksi database dan tidak boleh diunggah ke GitHub.
- Pastikan `.env` tercantum dalam `.gitignore`.
- Jangan menuliskan password atau connection string secara langsung di source code maupun README.
- Setiap pengguna yang menjalankan project perlu mengatur connection string Supabase miliknya sendiri.

## Catatan

Perintah `npx prisma db push` digunakan untuk menyelaraskan model Prisma dengan struktur database. Untuk pengembangan lebih lanjut, pengelolaan perubahan skema dapat menggunakan Prisma Migrate sesuai kebutuhan.

---

**Proyek Praktikum Web – Modul 5**  
**Nama Aplikasi: Daftar Tugas Mahasiswa**
