import express from "express";
import {
    getDashboardOverview,
    getDashboardPosts,
    getDashboardDrafts,
    getDashboardBookmarks,
    getDashboardHistory,
    getDashboardActivity,
} from "../controllers/dashboard.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// All dashboard routes require authentication
router.use(protect);

router.get("/overview", getDashboardOverview);
router.get("/posts", getDashboardPosts);
router.get("/drafts", getDashboardDrafts);
router.get("/bookmarks", getDashboardBookmarks);
router.get("/history", getDashboardHistory);
router.get("/activity", getDashboardActivity);

export default router;
