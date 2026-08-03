import express from "express";
import {
  createAnggota,
  deleteAnggota,
  getAnggota,
  getAnggotaById,
  updateAnggota,
} from "../controllers/anggotaController";
import { verifyToken } from "../middlewares/authMiddleware";

const router = express.Router();

router.get("/", getAnggota);
router.get("/:id", getAnggotaById);
router.post("/", verifyToken, createAnggota);
router.put("/:id", verifyToken, updateAnggota);
router.delete("/:id", verifyToken, deleteAnggota);

export default router;
