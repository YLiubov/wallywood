import { Request, Response } from "express";
import prisma from "../prisma";

const includeRelations = { genre: true, poster: true } as const;
const key = (req: Request) => ({ genreId: Number(req.params.genreId), posterId: Number(req.params.posterId) });

export async function getPosterGenres(_req: Request, res: Response): Promise<void> {
  res.json(await prisma.posterGenre.findMany({ include: includeRelations }));
}
export async function getPosterGenreById(req: Request, res: Response): Promise<void> {
  const item = await prisma.posterGenre.findUnique({ where: { genreId_posterId: key(req) }, include: includeRelations });
  if (!item) { res.status(404).json({ message: "PosterGenre not found" }); return; }
  res.json(item);
}
export async function createPosterGenre(req: Request, res: Response): Promise<void> {
  res.status(201).json(await prisma.posterGenre.create({ data: req.body }));
}
export async function updatePosterGenre(req: Request, res: Response): Promise<void> {
  res.json(await prisma.posterGenre.update({ where: { genreId_posterId: key(req) }, data: req.body }));
}
export async function deletePosterGenre(req: Request, res: Response): Promise<void> {
  await prisma.posterGenre.delete({ where: { genreId_posterId: key(req) } }); res.status(204).send();
}
