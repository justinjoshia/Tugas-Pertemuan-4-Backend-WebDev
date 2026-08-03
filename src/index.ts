import "dotenv/config";
import express from "express";
import authRoutes from "./routes/authRoutes";
import anggotaRoutes from "./routes/anggotaRoutes";

const port = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/anggota", anggotaRoutes);

app.get("/", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "API perpustakaan UPNVJ berjalan",
  });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
