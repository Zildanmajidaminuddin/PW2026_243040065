# Skenario Pengujian Postman – MovieSpace

Base URL: `http://localhost:3000` (pastikan server berjalan dengan `npm run dev`). Untuk POST/PATCH pilih Body → raw → JSON.

| No. | Metode | URL | Body / Kondisi | Hasil yang diharapkan |
|---|---|---|---|---|
| 1 | GET | `/api/watchlist` | None | 200 OK dan daftar data |
| 2 | GET | `/api/watchlist/1` | None | 200 OK dan detail ID 1 |
| 3 | GET | `/api/watchlist/999` | None | 404 Not Found |
| 4 | POST | `/api/watchlist` | `{"title":"Arrival","genre":"Sci-Fi, Drama","year":2016,"rating":7.9}` | 201 Created |
| 5 | POST | `/api/watchlist` | `{"title":"","genre":"Drama","year":2020,"rating":8}` | 400 Bad Request |
| 6 | PATCH | `/api/watchlist/1` | `{"status":"Selesai"}` | 200 OK dan status berubah |
| 7 | PATCH | `/api/watchlist/999` | `{"status":"Selesai"}` | 404 Not Found |
| 8 | PATCH | `/api/watchlist/1` | `{"rating":15}` | 400 Bad Request |
| 9 | DELETE | `/api/watchlist/2` | None | 200 OK dan data terhapus |
| 10 | DELETE | `/api/watchlist/999` | None | 404 Not Found |
| 11 | GET | `/api/watchlist/abc` | None | 400 Bad Request (format ID salah) |

## Bukti screenshot yang dimasukkan ke laporan
1. GET daftar (200).
2. GET detail ID 1 (200).
3. GET ID 999 (404).
4. POST data valid (201).
5. POST data tidak valid (400).
6. PATCH data valid (200).
7. PATCH rating di luar rentang (400).
8. PATCH ID 999 (404).
9. DELETE data valid (200).
10. DELETE ID 999 (404).
11. GET katalog film dari browser dan detail film.
12. Halaman watchlist setelah tambah/edit/hapus.
