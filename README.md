# Tugas 7 - Middleware (CRUD Buku API)

REST API sederhana untuk data Buku, dibuat dengan **Express + TypeScript**.
Fokus tugas ini: membuat **custom middleware** untuk autentikasi sederhana dan
**global error handler**.

## Struktur Folder

```
tugas-7-middleware/
├── src/
│   ├── controllers/
│   │   └── book.controller.ts   # Logic CRUD (get, create, update, delete)
│   ├── middlewares/
│   │   ├── auth.middleware.ts   # Cek header "authorization: rahasia"
│   │   └── error.middleware.ts  # Global error handler
│   ├── routes/
│   │   └── book.route.ts        # Daftar endpoint /api/books
│   └── index.ts                 # Entry point server
├── package.json
├── tsconfig.json
└── .gitignore
```

## Langkah-Langkah Membuat dari Nol

### 1. Buat folder project & init npm
```bash
mkdir tugas-7-middleware
cd tugas-7-middleware
npm init -y
```

### 2. Install dependencies
```bash
npm install express
npm install -D typescript ts-node nodemon @types/node @types/express
```

### 3. Generate tsconfig.json
```bash
npx tsc --init
```
Lalu sesuaikan `rootDir: "./src"` dan `outDir: "./dist"` (lihat file `tsconfig.json`
yang sudah saya siapkan).

### 4. Tambah script di package.json
```json
"scripts": {
  "dev": "nodemon src/index.ts",
  "build": "tsc",
  "start": "node dist/index.js"
}
```

### 5. Buat struktur folder src
```bash
mkdir -p src/controllers src/middlewares src/routes
```

### 6. Buat file satu per satu
Urutan yang masuk akal (sesuai alur logika, bukan sesuai video):
1. `src/controllers/book.controller.ts` — definisikan interface `Book` dan 5 fungsi CRUD (getAllBooks, getBookById, createBook, updateBook, deleteBook), semua pakai try/catch lalu `next(error)` kalau gagal.
2. `src/middlewares/auth.middleware.ts` — fungsi `requireAuth` yang mengecek `req.headers['authorization']`. Kalau bukan `"rahasia"`, lempar error status 401 lewat `next(error)`.
3. `src/middlewares/error.middleware.ts` — fungsi `errorHandler(err, req, res, next)` dengan **4 parameter** (ini penting, Express baru mengenali sebagai error-handling middleware kalau ada 4 parameter). Ambil `err.status` (default 500) dan `err.message`, lalu kirim JSON `{ success, status, message }`.
4. `src/routes/book.route.ts` — daftarkan route publik (GET) dan route privat (POST/PUT/DELETE yang dipasangi `requireAuth` sebagai middleware sebelum controller).
5. `src/index.ts` — buat `app`, pasang `express.json()`, pasang route `/api/books`, pasang fallback 404, lalu **paling akhir** pasang `errorHandler`. Urutan middleware di Express itu penting — error handler harus di baris paling bawah.

### 7. Jalankan server
```bash
npm run dev
```
Kalau berhasil akan muncul: `SERVER BERJALAN DI http://localhost:5050`

### 8. Test pakai Thunder Client / Postman
| Method | Endpoint            | Perlu Header `authorization: rahasia`? |
|--------|----------------------|:---:|
| GET    | /api/books           | ❌ |
| GET    | /api/books/:id        | ❌ |
| POST   | /api/books            | ✅ |
| PUT    | /api/books/:id         | ✅ |
| DELETE | /api/books/:id         | ✅ |

Contoh body untuk POST/PUT (raw JSON):
```json
{
  "title": "Buku TypeScript Holil",
  "author": "Holil",
  "year": 2026
}
```

Kalau header `authorization` tidak diisi atau salah, akan dapat response:
```json
{
  "success": false,
  "status": 401,
  "message": "Unauthorized: Akses ditolak! Anda tidak memiliki izin."
}
```

## Konsep Penting yang Dinilai di Tugas Ini
- **Custom middleware**: fungsi `(req, res, next) => {}` yang bisa memodifikasi request atau menghentikan alur sebelum sampai ke controller.
- **`next(error)`**: cara melempar error ke Express supaya ditangani oleh error handler, bukan langsung crash.
- **Error handling middleware**: dikenali Express karena punya 4 parameter `(err, req, res, next)`, dan harus didaftarkan **paling terakhir**, setelah semua route.
- **Middleware chaining**: `router.post('/', requireAuth, createBook)` — request lewat `requireAuth` dulu, baru lanjut ke `createBook` kalau `next()` dipanggil tanpa error.
