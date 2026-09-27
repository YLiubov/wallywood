import { Router } from "express";
import { createCartline, deleteCartline, getCartlineById, getCartlines, updateCartline } from "../controllers/cartlineController";
import { adminOnly, authorize } from "../middleware/authMiddleware";

const router = Router();
router.get("/", getCartlines);
router.get("/:id", getCartlineById);
router.post("/", authorize, adminOnly, createCartline);
router.put("/:id", authorize, adminOnly, updateCartline);
router.delete("/:id", authorize, adminOnly, deleteCartline);
export default router;
