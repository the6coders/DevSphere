import express from "express";
import { globalSearch, searchSuggestions } from "../controllers/search.controller.js";

const router = express.Router();

// GET /api/search/suggestions  — must be BEFORE /:q wildcard routes
router.get("/suggestions", searchSuggestions);

// GET /api/search
router.get("/", globalSearch);

export default router;
