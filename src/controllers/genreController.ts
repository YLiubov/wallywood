import { Request, Response } from "express";
import prisma from "../prisma";

export async function getGenres(_req: Request, res: Response): Promise<void> {
  res.json(
    await prisma.genre.findMany({
      include: { posters: { include: { poster: true } } },
    }),
  );
}
export async function getGenreById(req: Request, res: Response): Promise<void> {
  const genre = await prisma.genre.findUnique({
    where: { id: Number(req.params.id) },
    include: { posters: { include: { poster: true } } },
  });
  if (!genre) {
    res.status(404).json({ message: "Genre not found" });
    return;
  }
  res.json(genre);
}
export async function createGenre(req: Request, res: Response): Promise<void> {
  res.status(201).json(await prisma.genre.create({ data: req.body }));
}
export async function updateGenre(req: Request, res: Response): Promise<void> {
  res.json(
    await prisma.genre.update({
      where: { id: Number(req.params.id) },
      data: req.body,
    }),
  );
}
export async function deleteGenre(req: Request, res: Response): Promise<void> {
  await prisma.genre.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
}
