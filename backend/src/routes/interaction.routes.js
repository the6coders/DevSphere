import express from "express";
import {
    togglePostLike,
    toggleCommentLike,
    toggleBookmark,
    getMyBookmarks,
} from "../controllers/interaction.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Post interactions
router.patch("/posts/:id/like", protect, togglePostLike);
router.patch("/posts/:id/bookmark", protect, toggleBookmark);

// Comment interactions
router.patch("/comments/:id/like", protect, toggleCommentLike);

// User interactions
router.get("/users/me/bookmarks", protect, getMyBookmarks);

export default router;
