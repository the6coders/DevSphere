import express from "express";
import {
    createPost,
    getAllPosts,
    getSinglePost,
    getPostsByAuthor,
    updatePost,
    deletePost,
    publishPost,
    unpublishPost,
    incrementViews,
} from "../controllers/post.controller.js";
import { protect, optionalProtect } from "../middleware/auth.middleware.js";
import { setUploadFolder } from "../middleware/setUploadFolder.js";
import { upload } from "../middleware/upload.middleware.js";
import {
    validateCreatePost,
    validateUpdatePost,
} from "../validators/post.validator.js";

const router = express.Router();

const coverImageUpload = [
    setUploadFolder("posts/cover-images"),
    upload.single("coverImage"),
];

// Public routes (optionalProtect injects req.user when a valid token is present)
router.get("/", optionalProtect, getAllPosts);
router.get("/user/:username", getPostsByAuthor);
router.get("/:slug", optionalProtect, getSinglePost);

// Protected routes
router.post("/", protect, ...coverImageUpload, validateCreatePost, createPost);

router.patch("/:id", protect, ...coverImageUpload, validateUpdatePost, updatePost);
router.patch("/:id/publish", protect, publishPost);
router.patch("/:id/unpublish", protect, unpublishPost);
router.patch("/:id/views", incrementViews);

router.delete("/:id", protect, deletePost);

export default router;
