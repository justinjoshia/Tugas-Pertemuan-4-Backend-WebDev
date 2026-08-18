# API Perpustakaan UPNVJ

API Node.js Express untuk data anggota perpustakaan dengan autentikasi JWT, PostgreSQL 16, dan Drizzle ORM.

## Fitur

- Register user dengan password bcrypt.
- Login user dan mendapatkan token JWT.
- CRUD anggota.
- Proteksi JWT untuk `POST`, `PUT`, dan `DELETE` pada `/api/anggota`.
- Middleware CORS.
- Global error handler.
- Docker Compose untuk menjalankan Express dan PostgreSQL.

## Menjalankan dengan Docker

Pastikan Docker Desktop sudah terinstal dan berjalan.

```powershell
docker compose up --build
```

Aplikasi akan berjalan di:

```text
http://localhost:3000
```

PostgreSQL container memakai konfigurasi:

```text
Host dari komputer: localhost
Port dari komputer: 5434
Database: pertemuan6
User: postgres
Password: postgres
```

## Migrasi Database Drizzle

Saat container masih berjalan, buka terminal baru lalu jalankan:

```powershell
docker compose exec app npx drizzle-kit push
```

Perintah ini akan membuat tabel sesuai schema Drizzle.

## Endpoint Utama

### Register

```http
POST /api/auth/register
```

Body:

```json
{
  "nama": "Justin",
  "email": "justin@example.com",
  "password": "password123"
}
```

### Login

```http
POST /api/auth/login
```

Body:

```json
{
  "email": "justin@example.com",
  "password": "password123"
}
```

Response login berisi token JWT. Gunakan token tersebut pada Authorization Bearer Token untuk endpoint `POST`, `PUT`, dan `DELETE` anggota.

### Get Anggota

```http
GET /api/anggota
```

### Create Anggota

```http
POST /api/anggota
```

Body:

```json
{
  "nama": "Anggota Satu",
  "alamat": "Jakarta",
  "telepon": "08123456789"
}
```

### Update Anggota

```http
PUT /api/anggota/:id
```

Body:

```json
{
  "nama": "Anggota Satu Update",
  "alamat": "Depok",
  "telepon": "08987654321"
}
```

### Delete Anggota

```http
DELETE /api/anggota/:id
```

## Pengujian dengan Postman

Import collection berikut ke Postman:

```text
postman/api-perpustakaan-upnvj.postman_collection.json
```

Urutan pengujian:

1. Jalankan `Health Check`.
2. Jalankan `Register`.
3. Jalankan `Login`.
4. Jalankan `Get Anggota`.
5. Jalankan `Create Anggota`.
6. Jalankan `Update Anggota`.
7. Jalankan `Delete Anggota`.

Request `Login` akan menyimpan token otomatis ke collection variable `token`.

## Menjalankan Tanpa Docker

Isi file `.env`:

```env
DATABASE_URL=postgres://postgres:password@localhost:5432/pertemuan6
PORT=3000
JWT_SECRET=jwt_rahasia
```

Install dependency:

```powershell
npm.cmd install
```

Push schema Drizzle:

```powershell
npm.cmd run db:push
```

Jalankan aplikasi:

```powershell
npm.cmd run dev
```
