const express = require("express");
const app = express();
const port = 8080;

app.use(express.json());

let mahasiswa = [
  { nim: 100, nama: "Justin Joshia", jurusan: "S1 Sistem Informasi" },
  { nim: 101, nama: "Dylan Joseph", jurusan: "Informatika" },
  { nim: 102, nama: "Eren Yeager", jurusan: "Sains Data" },
];

app.get("/mahasiswa", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Data mahasiswa berhasil diambil",
    data: mahasiswa,
  });
});

app.get("/mahasiswa/:nim", (req, res) => {
  const nim = parseInt(req.params.nim);
  const data = mahasiswa.find((m) => m.nim === nim);

  if (!data) {
    return res.status(404).json({
      status: "error",
      message: "Mahasiswa tidak ditemukan",
    });
  }

  res.status(200).json({
    status: "success",
    message: "Data mahasiswa berdasarkan NIM berhasil diambil",
    data: data,
  });
});

app.post("/mahasiswa", (req, res) => {
  const { nama, jurusan } = req.body;

  if (!nama || !jurusan) {
    return res.status(400).json({
      status: "error",
      message: "Nama dan jurusan wajib diisi",
    });
  }

  const nimBaru = mahasiswa[mahasiswa.length - 1].nim + 1;
  const mahasiswaBaru = { nim: nimBaru, nama, jurusan };
  mahasiswa.push(mahasiswaBaru);

  res.status(201).json({
    status: "success",
    message: "Data mahasiswa berhasil ditambahkan",
    data: mahasiswaBaru,
  });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
