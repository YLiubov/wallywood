import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { Role } from "../generated/prisma/client";

type TokenPayload = { id: number; role: Role };

export function authorize(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Access token is required" });
    return;
  }

  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET!) as TokenPayload;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired access token" });
  }
}

export function adminOnly(req: Request, res: Response, next: NextFunction): void {
  if (req.user?.role !== Role.ADMIN) {
    res.status(403).json({ message: "Administrator access is required" });
    return;
  }
  next();
}
