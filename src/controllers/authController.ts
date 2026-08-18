import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { db } from "../config/db";
import { usersTable } from "../models/schema";
import { HttpError } from "../utils/httpError";

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET belum diisi di file .env");
}

export const register = async (req: Request, res: Response) => {
  const { nama, email, password } = req.body;

  if (
    typeof nama !== "string" ||
    nama.trim().length < 3 ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    password.length < 6
  ) {
    throw new HttpError(
      400,
      "Nama minimal 3 karakter, email wajib diisi, dan password minimal 6 karakter.",
    );
  }

  const normalizedEmail = email.trim().toLowerCase();
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const [createdUser] = await db
      .insert(usersTable)
      .values({
        nama: nama.trim(),
        email: normalizedEmail,
        password: hashedPassword,
      })
      .returning();

    return res.status(201).json({
      status: "success",
      message: "Registrasi berhasil",
      data: {
        id: createdUser.id,
        nama: createdUser.nama,
        email: createdUser.email,
      },
    });
  } catch (error: any) {
    if (error?.code === "23505") {
      throw new HttpError(409, "Email sudah terdaftar");
    }

    throw error;
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string"
  ) {
    throw new HttpError(400, "Email dan password wajib diisi");
  }

  const normalizedEmail = email.trim().toLowerCase();
  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, normalizedEmail));

  const user = users[0];

  if (!user) {
    throw new HttpError(401, "Email atau password salah");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new HttpError(401, "Email atau password salah");
  }

  const token = jwt.sign({ userId: user.id, email: user.email }, jwtSecret, {
    expiresIn: "2h",
  });

  return res.status(200).json({
    status: "success",
    message: "Login berhasil",
    data: {
      token,
    },
  });
};
