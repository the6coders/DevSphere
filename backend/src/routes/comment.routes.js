import express from "express";
import {
    createComment,
    replyToComment,
    getPostComments,
    updateComment,
    deleteComment,
} from "../controllers/comment.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public
router.get("/getpostComment/:postId", getPostComments);

// Protected
router.post("/addComment", protect, createComment);
router.post("/:id/reply", protect, replyToComment);

router.patch("/updateComment/:id", protect, updateComment);

router.delete("/deleteComment/:id", protect, deleteComment);

export default router;
