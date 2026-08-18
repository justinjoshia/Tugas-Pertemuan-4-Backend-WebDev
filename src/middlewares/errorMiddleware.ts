import { NextFunction, Request, Response } from "express";
import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";
import { HttpError } from "../utils/httpError";

export const notFoundHandler = (req: Request, _res: Response, next: NextFunction) => {
  next(new HttpError(404, `Route ${req.originalUrl} tidak ditemukan`));
};

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({
      status: "error",
      message: error.message,
    });
  }

  if (error instanceof TokenExpiredError) {
    return res.status(403).json({
      status: "error",
      message: "Token sudah kedaluwarsa",
    });
  }

  if (error instanceof JsonWebTokenError) {
    return res.status(403).json({
      status: "error",
      message: "Token tidak valid",
    });
  }

  if (typeof error === "object" && error !== null && "code" in error) {
    const databaseError = error as { code?: string };

    if (databaseError.code === "23505") {
      return res.status(409).json({
        status: "error",
        message: "Data sudah terdaftar",
      });
    }
  }

  return res.status(500).json({
    status: "error",
    message: "Terjadi kesalahan pada server",
  });
};
