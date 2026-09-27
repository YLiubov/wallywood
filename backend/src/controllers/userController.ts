import { Request, Response } from "express";
import bcrypt from "bcrypt";
import prisma from "../prisma";

const publicUserFields = {
  id: true, firstname: true, lastname: true, email: true, role: true,
  isActive: true, createdAt: true, updatedAt: true,
} as const;

export async function getUsers(_req: Request, res: Response): Promise<void> {
  res.json(await prisma.user.findMany({ select: publicUserFields }));
}

export async function getUserById(req: Request, res: Response): Promise<void> {
  const user = await prisma.user.findUnique({ where: { id: Number(req.params.id) }, select: publicUserFields });
  if (!user) { res.status(404).json({ message: "User not found" }); return; }
  res.json(user);
}

export async function createUser(req: Request, res: Response): Promise<void> {
  const { firstname, lastname, email, password, role, isActive } = req.body;
  if (!firstname || !email || !password) {
    res.status(400).json({ message: "firstname, email and password are required" }); return;
  }
  const user = await prisma.user.create({
    data: { firstname, lastname, email, password: await bcrypt.hash(password, 10), role, isActive },
    select: publicUserFields,
  });
  res.status(201).json(user);
}

export async function updateUser(req: Request, res: Response): Promise<void> {
  const data = { ...req.body };
  if (data.password) data.password = await bcrypt.hash(data.password, 10);
  const user = await prisma.user.update({ where: { id: Number(req.params.id) }, data, select: publicUserFields });
  res.json(user);
}

export async function deleteUser(req: Request, res: Response): Promise<void> {
  await prisma.user.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
}
