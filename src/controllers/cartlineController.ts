import { Request, Response } from "express";
import prisma from "../prisma";

const relations = {
  user: { select: { id: true, email: true } },
  poster: true,
} as const;
export async function getCartlines(
  _req: Request,
  res: Response,
): Promise<void> {
  res.json(await prisma.cartline.findMany({ include: relations }));
}
export async function getCartlineById(
  req: Request,
  res: Response,
): Promise<void> {
  const item = await prisma.cartline.findUnique({
    where: { id: Number(req.params.id) },
    include: relations,
  });
  if (!item) {
    res.status(404).json({ message: "Cartline not found" });
    return;
  }
  res.json(item);
}
export async function createCartline(
  req: Request,
  res: Response,
): Promise<void> {
  res.status(201).json(await prisma.cartline.create({ data: req.body }));
}
export async function updateCartline(
  req: Request,
  res: Response,
): Promise<void> {
  res.json(
    await prisma.cartline.update({
      where: { id: Number(req.params.id) },
      data: req.body,
    }),
  );
}
export async function deleteCartline(
  req: Request,
  res: Response,
): Promise<void> {
  await prisma.cartline.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
}
