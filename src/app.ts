import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import anggotaRoutes from "./routes/anggotaRoutes";
import { errorHandler, notFoundHandler } from "./middlewares/errorMiddleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/anggota", anggotaRoutes);

app.get("/", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "API perpustakaan UPNVJ berjalan",
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
