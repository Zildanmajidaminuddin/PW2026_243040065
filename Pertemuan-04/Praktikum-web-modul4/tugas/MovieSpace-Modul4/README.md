# MovieSpace – Praktikum Web Modul 4

Aplikasi katalog film dan pengelolaan *watchlist* pribadi yang dibangun menggunakan **Next.js 16 App Router**. Aplikasi ini mengintegrasikan API publik The Movie Database (TMDB) untuk menampilkan informasi film serta menyediakan API internal untuk mengelola daftar tontonan pengguna.

## 1. Informasi Project

| Keterangan | Detail |
|---|---|
| Nama Project | MovieSpace |
| Mata Kuliah | Praktikum Pemrograman Web |
| Modul | Modul 4 – Data Fetching dan Route Handlers API |
| Framework | Next.js 16 |
| Bahasa Pemrograman | JavaScript |
| Styling | CSS |
| API Publik | The Movie Database (TMDB) |
| API Internal | Next.js Route Handlers |

## 2. Deskripsi Aplikasi

MovieSpace merupakan aplikasi katalog film yang memungkinkan pengguna menjelajahi film populer, melihat informasi detail film, dan mengelola daftar tontonan pribadi melalui fitur *watchlist*.

Aplikasi ini dibuat untuk menerapkan konsep *data fetching* menggunakan Server Component, pengelolaan kondisi pemuatan dan kesalahan, serta implementasi API menggunakan Route Handlers pada Next.js.

## 3. Fitur Utama

### A. Beranda
- Menampilkan halaman utama MovieSpace.
- Menyediakan navigasi menuju katalog film dan *watchlist*.
- Menampilkan pengenalan fitur aplikasi.

### B. Katalog Film
- Mengambil daftar film populer dari API publik TMDB.
- Menampilkan poster, judul, tahun rilis, dan rating film.
- Menggunakan Server Component dengan `async/await` dan `fetch()`.

### C. Detail Film
- Menampilkan informasi film berdasarkan ID.
- Menampilkan poster, judul, sinopsis, genre, bahasa asli, durasi, dan rating.
- Menggunakan Dynamic Route `/catalog/[id]`.
- Menampilkan halaman 404 apabila ID film tidak ditemukan.

### D. Loading dan Error Handling
- `loading.js` menampilkan indikator ketika data katalog sedang dimuat.
- `error.js` menangani kesalahan saat pengambilan data.
- Tombol Coba Lagi digunakan untuk mengulangi proses pemuatan data.

### E. Watchlist
- Menambahkan judul film ke daftar tontonan.
- Mengubah informasi film melalui fitur Edit.
- Mengubah status tontonan.
- Menghapus judul dari daftar tontonan.
- Menampilkan jumlah judul yang tersimpan.

Status tontonan terdiri dari:
1. Belum Ditonton
2. Sedang Ditonton
3. Selesai

## 4. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Next.js 16 | Framework aplikasi |
| React | Membangun antarmuka pengguna |
| JavaScript | Logika aplikasi |
| CSS | Mengatur tampilan aplikasi |
| TMDB API | Mengambil data film |
| Postman | Menguji endpoint API |
| Git dan GitHub | Pengelolaan versi dan penyimpanan project |

## 5. Struktur Folder

```text
MovieSpace-Modul4/
│
├── app/
│   ├── api/
│   │   └── watchlist/
│   │       ├── [id]/
│   │       │   └── route.js
│   │       └── route.js
│   │
│   ├── catalog/
│   │   ├── [id]/
│   │   │   ├── not-found.js
│   │   │   └── page.js
│   │   ├── error.js
│   │   ├── loading.js
│   │   └── page.js
│   │
│   ├── components/
│   │   └── WatchlistClient.js
│   │
│   ├── watchlist/
│   │   └── page.js
│   │
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── lib/
│   └── watchlistStore.js
│
├── postman/
│   └── MovieSpace.postman_collection.json
│
├── .env.example
├── .gitignore
├── package.json
├── POSTMAN-TESTS.md
└── README.md
```

## 6. Persiapan dan Instalasi

### Persyaratan
- Node.js minimal versi 20.9.
- npm.
- Akun TMDB untuk memperoleh API Read Access Token.

### A. Clone Repository

```bash
git clone https://github.com/Zildanmajidaminuddin/PW2026_243040065.git
```

Masuk ke folder project:

```bash
cd PW2026_243040065/MovieSpace-Modul4
```

### B. Instalasi Dependency

```bash
npm install
```

### C. Konfigurasi API TMDB

Buat file `.env.local` pada folder utama project, sejajar dengan `package.json`.

Isi file tersebut dengan:

```env
TMDB_READ_ACCESS_TOKEN=ISI_TOKEN_TMDB_MILIK_ANDA
```

Ganti nilai tersebut menggunakan API Read Access Token milik sendiri.

**Catatan:** Jangan mengunggah file `.env.local` atau token API ke GitHub. Gunakan `.env.example` sebagai contoh konfigurasi tanpa token asli.

### D. Menjalankan Aplikasi

```bash
npm run dev
```

Buka browser melalui alamat:

```text
http://localhost:3000
```

## 7. Halaman Aplikasi

| Halaman | URL | Fungsi |
|---|---|---|
| Beranda | `/` | Halaman utama MovieSpace |
| Katalog | `/catalog` | Menampilkan film populer |
| Detail Film | `/catalog/[id]` | Menampilkan informasi detail film |
| Watchlist | `/watchlist` | Mengelola daftar tontonan |

## 8. Implementasi Route Handlers API

MovieSpace menyediakan API internal untuk mengelola data *watchlist*.

| Method | Endpoint | Fungsi | Status Sukses |
|---|---|---|---|
| GET | `/api/watchlist` | Mengambil seluruh data | 200 |
| POST | `/api/watchlist` | Menambahkan data baru | 201 |
| GET | `/api/watchlist/[id]` | Mengambil data berdasarkan ID | 200 |
| PATCH | `/api/watchlist/[id]` | Memperbarui sebagian data | 200 |
| DELETE | `/api/watchlist/[id]` | Menghapus data berdasarkan ID | 200 |

### Validasi API

API juga menangani beberapa kondisi kesalahan:

- **400 Bad Request:** Input tidak valid, format JSON salah, atau ID tidak sesuai format.
- **404 Not Found:** Data dengan ID yang diminta tidak ditemukan.

Pada Dynamic Route, parameter `params` diproses menggunakan `await params` sesuai implementasi Next.js 16.

## 9. Pengujian Menggunakan Postman

Pengujian dilakukan menggunakan Postman dengan collection `MovieSpace.postman_collection.json`.

Skenario pengujian meliputi:

| No. | Pengujian | Hasil yang Diharapkan |
|---|---|---|
| 1 | GET seluruh watchlist | 200 OK |
| 2 | GET detail ID 1 | 200 OK |
| 3 | GET ID tidak ditemukan | 404 Not Found |
| 4 | POST data valid | 201 Created |
| 5 | POST data tidak valid | 400 Bad Request |
| 6 | PATCH ubah status | 200 OK |
| 7 | PATCH rating tidak valid | 400 Bad Request |
| 8 | PATCH ID tidak ditemukan | 404 Not Found |
| 9 | DELETE data valid | 200 OK |
| 10 | DELETE ID tidak ditemukan | 404 Not Found |
| 11 | GET format ID salah | 400 Bad Request |

Dokumentasi skenario dan hasil pengujian juga tersedia pada file `POSTMAN-TESTS.md`.

## 10. Catatan Penyimpanan Data

Data *watchlist* dikelola melalui `lib/watchlistStore.js` sebagai penyimpanan sementara berbasis memori aplikasi.

Dengan demikian, data tidak menggunakan database permanen dan dapat kembali ke kondisi awal ketika server dihentikan atau dimulai ulang.

Sementara itu, data katalog dan detail film diperoleh dari API publik TMDB.

## 11. Sumber API

Aplikasi menggunakan layanan API publik berikut:

- The Movie Database (TMDB): https://www.themoviedb.org/
- Dokumentasi API TMDB: https://developer.themoviedb.org/docs

## 12. Kredit dan Atribusi

Data dan gambar film disediakan oleh TMDB.

This product uses the TMDB API but is not endorsed or certified by TMDB.

---

**MovieSpace – Praktikum Web Modul 4**

Dibuat sebagai implementasi pembelajaran Data Fetching dan Route Handlers API menggunakan Next.js 16.