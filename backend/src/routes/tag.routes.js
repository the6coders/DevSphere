import express from "express";
import {
    createTag,
    getAllTags,
    getTrendingTags,
    getSingleTag,
    updateTag,
    deleteTag,
    followTag,
} from "../controllers/tag.controller.js";
import { protect, authorizedAdmin } from "../middleware/auth.middleware.js";
import { setUploadFolder } from "../middleware/setUploadFolder.js";
import { upload } from "../middleware/upload.middleware.js";

const router = express.Router();

const logoUpload = [
    setUploadFolder("tags/logos"),
    upload.single("logo"),
];

// Public
router.get("/", getAllTags);
router.get("/trending", getTrendingTags);   // must be BEFORE /:slug
router.get("/:slug", getSingleTag);

// Admin only
router.post("/", protect, authorizedAdmin, ...logoUpload, createTag);

// Authenticated (follow) — BEFORE /:id to avoid conflict
router.patch("/:id/follow", protect, followTag);

// Admin only
router.patch("/:id", protect, authorizedAdmin, ...logoUpload, updateTag);
router.delete("/:id", protect, authorizedAdmin, deleteTag);

export default router;
