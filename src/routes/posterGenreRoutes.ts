import { Router } from "express";
import { createPosterGenre, deletePosterGenre, getPosterGenreById, getPosterGenres, updatePosterGenre } from "../controllers/posterGenreController";
import { adminOnly, authorize } from "../middleware/authMiddleware";

const router = Router();
router.get("/", getPosterGenres);
router.get("/:genreId/:posterId", getPosterGenreById);
router.post("/", authorize, adminOnly, createPosterGenre);
router.put("/:genreId/:posterId", authorize, adminOnly, updatePosterGenre);
router.delete("/:genreId/:posterId", authorize, adminOnly, deletePosterGenre);
export default router;
