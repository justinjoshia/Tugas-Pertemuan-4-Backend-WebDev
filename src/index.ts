import "dotenv/config";
import express from "express";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { mahasiswaTable } from "./db/schema";

const port = Number(process.env.PORT) || 3000;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL belum diisi di file .env");
}

const db = drizzle(process.env.DATABASE_URL);
const app = express();

app.use(express.json());

app.get("/mahasiswa", async (_req, res) => {
  const mahasiswa = await db.select().from(mahasiswaTable);

  res.status(200).json({
    status: "success",
    message: "Data mahasiswa berhasil diambil",
    data: mahasiswa,
  });
});

app.get("/mahasiswa/:nim", async (req, res) => {
  const [mahasiswa] = await db
    .select()
    .from(mahasiswaTable)
    .where(eq(mahasiswaTable.nim, req.params.nim));

  if (!mahasiswa) {
    return res.status(404).json({
      status: "error",
      message: "Mahasiswa tidak ditemukan",
    });
  }

  res.status(200).json({
    status: "success",
    message: "Data mahasiswa berdasarkan NIM berhasil diambil",
    data: mahasiswa,
  });
});

app.post("/mahasiswa", async (req, res) => {
  const { nama, nim, umur, jurusan } = req.body;
  const umurNumber = Number(umur);

  if (typeof nama !== "string" || nama.trim().length < 3) {
    return res.status(400).json({
      status: "error",
      message: "Nama tidak boleh kosong dan minimal berisi 3 karakter",
    });
  }

  if (typeof nim !== "string" || !/^\d+$/.test(nim)) {
    return res.status(400).json({
      status: "error",
      message: "NIM harus diisi dan wajib berupa string angka",
    });
  }

  if (umur === undefined || umur === null || !Number.isInteger(umurNumber) || umurNumber < 15) {
    return res.status(400).json({
      status: "error",
      message: "Umur harus diisi, berupa angka, dan tidak boleh kurang dari 15 tahun",
    });
  }

  try {
    const [mahasiswaBaru] = await db
      .insert(mahasiswaTable)
      .values({
        nama: nama.trim(),
        nim,
        umur: umurNumber,
        jurusan: typeof jurusan === "string" && jurusan.trim() ? jurusan.trim() : null,
      })
      .returning();

    res.status(201).json({
      status: "success",
      message: "Data mahasiswa berhasil ditambahkan",
      data: mahasiswaBaru,
    });
  } catch (error: any) {
    if (error?.code === "23505") {
      return res.status(409).json({
        status: "error",
        message: "NIM sudah terdaftar",
      });
    }

    res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server",
    });
  }
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
