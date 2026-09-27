import { Router } from "express";
import { createPoster, deletePoster, getPosterById, getPosters, updatePoster } from "../controllers/posterController";
import { adminOnly, authorize } from "../middleware/authMiddleware";

const router = Router();
router.get("/", getPosters);
router.get("/:id", getPosterById);
router.post("/", authorize, adminOnly, createPoster);
router.put("/:id", authorize, adminOnly, updatePoster);
router.delete("/:id", authorize, adminOnly, deletePoster);
export default router;
