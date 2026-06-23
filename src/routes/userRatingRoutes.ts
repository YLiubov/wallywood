import { Router } from "express";
import { createUserRating, deleteUserRating, getUserRatingById, getUserRatings, updateUserRating } from "../controllers/userRatingController";
import { adminOnly, authorize } from "../middleware/authMiddleware";

const router = Router();
router.get("/", getUserRatings);
router.get("/:id", getUserRatingById);
router.post("/", authorize, adminOnly, createUserRating);
router.put("/:id", authorize, adminOnly, updateUserRating);
router.delete("/:id", authorize, adminOnly, deleteUserRating);
export default router;
