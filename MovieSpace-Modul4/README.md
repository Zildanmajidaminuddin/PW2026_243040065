# MovieSpace – Tugas Terstruktur Praktikum Web Modul 4

Aplikasi katalog film dan pengelolaan watchlist pribadi menggunakan Next.js 16 App Router.

## Kesesuaian dengan instruksi modul
- Server Component mengambil daftar film dan detail film dari API publik TMDB menggunakan `async/await` dan `fetch()`.
- `app/catalog/loading.js` menampilkan UI pemuatan dan `app/catalog/error.js` menangani kegagalan pengambilan data.
- Route Handler `/api/watchlist` menyediakan GET dan POST.
- Route Handler `/api/watchlist/[id]` menyediakan GET, PATCH, dan DELETE; setiap handler dinamis menggunakan `const { id } = await params`.
- Validasi input mengembalikan 400 Bad Request, sedangkan ID yang tidak ditemukan mengembalikan 404 Not Found.
- Client Component `WatchlistClient.js` berkomunikasi dengan API internal melalui `fetch()`.
- `POSTMAN-TESTS.md` dan `postman/MovieSpace.postman_collection.json` berisi skenario pengujian.

## 1. Persiapan
Gunakan Node.js minimal 20.9. Buat akun gratis TMDB, lalu ambil API Read Access Token dari https://www.themoviedb.org/settings/api.

Buat file `.env.local` di folder utama (sejajar dengan `package.json`) dan isi:

```env
TMDB_READ_ACCESS_TOKEN=ISI_TOKEN_READ_ACCESS_TMDB
```

Jangan unggah `.env.local` atau token ke GitHub.

## 2. Instalasi dan menjalankan
```bash
npm install
npm run dev
```
Buka http://localhost:3000. Halaman katalog publik berada di `/catalog`, detail film di `/catalog/[id]`, dan pengelolaan data lokal di `/watchlist`.

## 3. Endpoint API internal
| Method | Endpoint | Fungsi | Status sukses |
|---|---|---|---|
| GET | `/api/watchlist` | Membaca semua data | 200 |
| POST | `/api/watchlist` | Menambah data | 201 |
| GET | `/api/watchlist/:id` | Membaca detail | 200 |
| PATCH | `/api/watchlist/:id` | Mengubah sebagian data | 200 |
| DELETE | `/api/watchlist/:id` | Menghapus data | 200 |

Contoh body POST:
```json
{"title":"Arrival","genre":"Sci-Fi, Drama","year":2016,"rating":7.9}
```
Contoh body PATCH:
```json
{"status":"Selesai"}
```

## 4. Catatan penyimpanan
Data watchlist disimpan sementara di memori server menggunakan `globalThis`, mengikuti pola penyimpanan praktikum. Data bukan database permanen dan dapat kembali ke data awal setelah server dimulai ulang.

## 5. Pengujian
Import `postman/MovieSpace.postman_collection.json` ke Postman. Pastikan server Next.js aktif di port 3000, lalu jalankan request secara berurutan. Cocokkan hasil aktual dengan status yang diharapkan dan ambil screenshot untuk laporan.

## 6. Atribusi
Data katalog dan gambar film diperoleh dari The Movie Database (TMDB). This product uses the TMDB API but is not endorsed or certified by TMDB.
