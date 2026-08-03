CREATE TABLE "users" (
    "id" serial PRIMARY KEY,
    "nama" varchar(255) NOT NULL,
    "email" varchar(255) NOT NULL UNIQUE,
    "password" varchar(255) NOT NULL
);

CREATE TABLE "anggota" (
    "id" serial PRIMARY KEY,
    "nama" varchar(255) NOT NULL,
    "alamat" varchar(255),
    "telepon" varchar(255)
);
