import { Request, Response } from "express";
import prisma from "../prisma";

const relations = { user: { select: { id: true, email: true } }, poster: true } as const;
export async function getUserRatings(_req: Request, res: Response): Promise<void> { res.json(await prisma.userRating.findMany({ include: relations })); }
export async function getUserRatingById(req: Request, res: Response): Promise<void> {
  const item = await prisma.userRating.findUnique({ where: { id: Number(req.params.id) }, include: relations });
  if (!item) { res.status(404).json({ message: "UserRating not found" }); return; } res.json(item);
}
export async function createUserRating(req: Request, res: Response): Promise<void> {
  const { rating } = req.body;
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) { res.status(400).json({ message: "rating must be an integer from 1 to 5" }); return; }
  res.status(201).json(await prisma.userRating.create({ data: req.body }));
}
export async function updateUserRating(req: Request, res: Response): Promise<void> {
  const { rating } = req.body;
  if (rating !== undefined && (!Number.isInteger(rating) || rating < 1 || rating > 5)) { res.status(400).json({ message: "rating must be an integer from 1 to 5" }); return; }
  res.json(await prisma.userRating.update({ where: { id: Number(req.params.id) }, data: req.body }));
}
export async function deleteUserRating(req: Request, res: Response): Promise<void> { await prisma.userRating.delete({ where: { id: Number(req.params.id) } }); res.status(204).send(); }
