import { Router } from "express";
import { createGenre, deleteGenre, getGenreById, getGenres, updateGenre } from "../controllers/genreController";
import { adminOnly, authorize } from "../middleware/authMiddleware";

const router = Router();
router.get("/", getGenres);
router.get("/:id", getGenreById);
router.post("/", authorize, adminOnly, createGenre);
router.put("/:id", authorize, adminOnly, updateGenre);
router.delete("/:id", authorize, adminOnly, deleteGenre);
export default router;
