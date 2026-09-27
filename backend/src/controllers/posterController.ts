import { Request, Response } from "express";
import prisma from "../prisma";

const posterRelations = { genres: { include: { genre: true } } } as const;

export async function getPosters(_req: Request, res: Response): Promise<void> {
  res.json(await prisma.poster.findMany({ include: posterRelations }));
}
export async function getPosterById(
  req: Request,
  res: Response,
): Promise<void> {
  const poster = await prisma.poster.findUnique({
    where: { id: Number(req.params.id) },
    include: posterRelations,
  });
  if (!poster) {
    res.status(404).json({ message: "Poster not found" });
    return;
  }
  res.json(poster);
}
export async function createPoster(req: Request, res: Response): Promise<void> {
  res.status(201).json(await prisma.poster.create({ data: req.body }));
}
export async function updatePoster(req: Request, res: Response): Promise<void> {
  res.json(
    await prisma.poster.update({
      where: { id: Number(req.params.id) },
      data: req.body,
    }),
  );
}
export async function deletePoster(req: Request, res: Response): Promise<void> {
  await prisma.poster.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
}
