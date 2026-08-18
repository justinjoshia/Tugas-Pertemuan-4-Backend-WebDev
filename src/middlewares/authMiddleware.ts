import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { HttpError } from "../utils/httpError";

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET belum diisi di file .env");
}

interface TokenPayload {
  userId: number;
  email: string;
  iat?: number;
  exp?: number;
}

interface AuthRequest extends Request {
  user?: TokenPayload;
}

export const verifyToken = (
  req: AuthRequest,
  _res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new HttpError(401, "Token tidak ditemukan"));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded as TokenPayload;
    next();
  } catch (error) {
    next(error);
  }
};
