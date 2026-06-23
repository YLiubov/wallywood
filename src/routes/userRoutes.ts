import { Router } from "express";
import { createUser, deleteUser, getUserById, getUsers, updateUser } from "../controllers/userController";
import { adminOnly, authorize } from "../middleware/authMiddleware";

const router = Router();
router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", authorize, adminOnly, createUser);
router.put("/:id", authorize, adminOnly, updateUser);
router.delete("/:id", authorize, adminOnly, deleteUser);
export default router;
