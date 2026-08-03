import { integer, pgTable, serial, varchar } from "drizzle-orm/pg-core";

export const mahasiswaTable = pgTable("mahasiswa", {
  id: serial("id").primaryKey(),
  nama: varchar({ length: 255 }).notNull(),
  nim: varchar({ length: 255 }).notNull().unique(),
  umur: integer().notNull(),
  jurusan: varchar({ length: 255 }),
});

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  nama: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  password: varchar({ length: 255 }).notNull(),
});

export const anggotaTable = pgTable("anggota", {
  id: serial("id").primaryKey(),
  nama: varchar({ length: 255 }).notNull(),
  alamat: varchar({ length: 255 }),
  telepon: varchar({ length: 255 }),
});
