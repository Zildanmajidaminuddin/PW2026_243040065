# Skenario Pengujian Postman – MovieSpace

## 1. Tujuan Pengujian

Pengujian API dilakukan menggunakan Postman untuk memastikan seluruh fungsi Route Handlers pada aplikasi MovieSpace berjalan sesuai dengan kebutuhan. Pengujian mencakup proses membaca, menambahkan, memperbarui, dan menghapus data *watchlist*, termasuk pengujian validasi input dan penanganan data yang tidak ditemukan.

## 2. Konfigurasi Pengujian

- **Aplikasi:** MovieSpace
- **Base URL:** `http://localhost:3000`
- **Tools:** Postman
- **Format Body:** Body → raw → JSON
- **Content-Type:** `application/json`

Pastikan server Next.js sudah berjalan menggunakan perintah:

```bash
npm run dev
```

## 3. Daftar Skenario Pengujian

| No. | Metode | Endpoint | Body / Kondisi | Hasil yang Diharapkan |
|---|---|---|---|---|
| 1 | GET | `/api/watchlist` | Tanpa body | 200 OK – Menampilkan seluruh data |
| 2 | GET | `/api/watchlist/1` | Tanpa body | 200 OK – Menampilkan detail ID 1 |
| 3 | GET | `/api/watchlist/999` | Tanpa body | 404 Not Found – Data tidak ditemukan |
| 4 | POST | `/api/watchlist` | `{"title":"Arrival","genre":"Sci-Fi, Drama","year":2016,"rating":7.9}` | 201 Created – Data berhasil ditambahkan |
| 5 | POST | `/api/watchlist` | `{"title":"","genre":"Drama","year":2020,"rating":8}` | 400 Bad Request – Input tidak valid |
| 6 | PATCH | `/api/watchlist/1` | `{"status":"Selesai"}` | 200 OK – Status berhasil diubah |
| 7 | PATCH | `/api/watchlist/1` | `{"rating":15}` | 400 Bad Request – Rating di luar rentang |
| 8 | PATCH | `/api/watchlist/999` | `{"status":"Selesai"}` | 404 Not Found – Data tidak ditemukan |
| 9 | DELETE | `/api/watchlist/2` | Tanpa body | 200 OK – Data berhasil dihapus |
| 10 | DELETE | `/api/watchlist/999` | Tanpa body | 404 Not Found – Data tidak ditemukan |
| 11 | GET | `/api/watchlist/abc` | Tanpa body | 400 Bad Request – Format ID salah |

## 4. Penjelasan Setiap Metode Pengujian

### A. GET – Mengambil Data

Metode GET digunakan untuk membaca data *watchlist* yang tersimpan pada aplikasi. Pengujian dilakukan untuk mengambil seluruh data, mengambil data berdasarkan ID, serta memastikan sistem memberikan respons 404 ketika data tidak ditemukan.

### B. POST – Menambahkan Data

Metode POST digunakan untuk menambahkan judul film baru ke dalam *watchlist*. Pengujian dilakukan menggunakan data valid dan data tidak valid untuk memastikan sistem dapat menerima data yang sesuai serta menolak input yang tidak memenuhi ketentuan.

### C. PATCH – Memperbarui Data

Metode PATCH digunakan untuk memperbarui sebagian informasi pada data *watchlist*. Pengujian mencakup perubahan status tontonan, validasi rating, serta pemeriksaan ID yang tidak ditemukan.

### D. DELETE – Menghapus Data

Metode DELETE digunakan untuk menghapus judul film berdasarkan ID. Pengujian dilakukan untuk memastikan data yang tersedia dapat dihapus dan sistem memberikan respons 404 apabila ID tidak ditemukan.

## 5. Penjelasan Kode Status HTTP

| Kode | Keterangan | Fungsi dalam Pengujian |
|---|---|---|
| 200 | OK | Permintaan berhasil diproses |
| 201 | Created | Data baru berhasil dibuat |
| 400 | Bad Request | Input atau format permintaan tidak valid |
| 404 | Not Found | Data dengan ID yang diminta tidak ditemukan |

## 6. Penggunaan Fitur Tests pada Postman

Postman menyediakan fitur Tests untuk melakukan pemeriksaan otomatis terhadap respons API setelah permintaan dikirim.

Contoh kode pengujian:

```javascript
pm.test("Status 400", () => {
    pm.response.to.have.status(400);
});
```

Kode tersebut digunakan untuk memastikan server memberikan respons HTTP 400 sesuai dengan skenario pengujian input tidak valid.

Dengan menggunakan fitur Tests, hasil pengujian dapat diperiksa secara otomatis sehingga mempermudah proses verifikasi setiap endpoint.

## 7. Daftar Bukti Screenshot

Screenshot hasil pengujian yang perlu disertakan dalam laporan praktikum:

1. GET seluruh data (200 OK).
2. GET detail ID 1 (200 OK).
3. GET ID 999 (404 Not Found).
4. POST data valid (201 Created).
5. POST data tidak valid (400 Bad Request).
6. PATCH perubahan status (200 OK).
7. PATCH rating tidak valid (400 Bad Request).
8. PATCH ID 999 (404 Not Found).
9. DELETE data valid (200 OK).
10. DELETE ID 999 (404 Not Found).
11. GET format ID salah (400 Bad Request).
12. Tampilan katalog film pada browser.
13. Tampilan detail film pada browser.
14. Tampilan *watchlist* setelah proses tambah, edit, ubah status, dan hapus.

## 8. Kesimpulan Pengujian

Berdasarkan skenario pengujian menggunakan Postman, Route Handlers pada aplikasi MovieSpace dirancang untuk mendukung operasi GET, POST, PATCH, dan DELETE. Pengujian juga mencak