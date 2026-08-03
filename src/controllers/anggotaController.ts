import { Request, Response } from "express";
import { db } from "../config/db";
import { anggotaTable } from "../models/schema";
import { eq } from "drizzle-orm";

export const getAnggota = async (_req: Request, res: Response) => {
  const anggota = await db.select().from(anggotaTable);

  res.status(200).json({
    status: "success",
    message: "Data anggota berhasil diambil",
    data: anggota,
  });
};

export const getAnggotaById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      status: "error",
      message: "ID anggota tidak valid",
    });
  }

  const [anggota] = await db
    .select()
    .from(anggotaTable)
    .where(eq(anggotaTable.id, id));

  if (!anggota) {
    return res.status(404).json({
      status: "error",
      message: "Anggota tidak ditemukan",
    });
  }

  res.status(200).json({
    status: "success",
    message: "Data anggota berhasil diambil",
    data: anggota,
  });
};

export const createAnggota = async (req: Request, res: Response) => {
  const { nama, alamat, telepon } = req.body;

  if (typeof nama !== "string" || nama.trim().length < 3) {
    return res.status(400).json({
      status: "error",
      message: "Nama anggota minimal 3 karakter",
    });
  }

  const [createdAnggota] = await db
    .insert(anggotaTable)
    .values({
      nama: nama.trim(),
      alamat: typeof alamat === "string" ? alamat.trim() : null,
      telepon: typeof telepon === "string" ? telepon.trim() : null,
    })
    .returning();

  res.status(201).json({
    status: "success",
    message: "Anggota berhasil ditambahkan",
    data: createdAnggota,
  });
};

export const updateAnggota = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { nama, alamat, telepon } = req.body;

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      status: "error",
      message: "ID anggota tidak valid",
    });
  }

  if (typeof nama !== "string" || nama.trim().length < 3) {
    return res.status(400).json({
      status: "error",
      message: "Nama anggota minimal 3 karakter",
    });
  }

  const [existingAnggota] = await db
    .select()
    .from(anggotaTable)
    .where(eq(anggotaTable.id, id));

  if (!existingAnggota) {
    return res.status(404).json({
      status: "error",
      message: "Anggota tidak ditemukan",
    });
  }

  const [updatedAnggota] = await db
    .update(anggotaTable)
    .set({
      nama: nama.trim(),
      alamat:
        typeof alamat === "string" ? alamat.trim() : existingAnggota.alamat,
      telepon:
        typeof telepon === "string" ? telepon.trim() : existingAnggota.telepon,
    })
    .where(eq(anggotaTable.id, id))
    .returning();

  res.status(200).json({
    status: "success",
    message: "Anggota berhasil diperbarui",
    data: updatedAnggota,
  });
};

export const deleteAnggota = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      status: "error",
      message: "ID anggota tidak valid",
    });
  }

  const [existingAnggota] = await db
    .select()
    .from(anggotaTable)
    .where(eq(anggotaTable.id, id));

  if (!existingAnggota) {
    return res.status(404).json({
      status: "error",
      message: "Anggota tidak ditemukan",
    });
  }

  await db.delete(anggotaTable).where(eq(anggotaTable.id, id));

  res.status(200).json({
    status: "success",
    message: "Anggota berhasil dihapus",
  });
};
