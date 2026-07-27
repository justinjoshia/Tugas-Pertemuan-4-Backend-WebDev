CREATE TABLE "mahasiswa" (
	"id" serial PRIMARY KEY,
	"nama" varchar(255) NOT NULL,
	"nim" varchar(255) NOT NULL UNIQUE,
	"umur" integer NOT NULL,
	"jurusan" varchar(255)
);
