import Post from "../models/Post.js";
import User from "../models/user.model.js";
import Tag from "../models/Tag.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

const AUTHOR_FIELDS = "username firstName lastName profilePicture";

// Build a case-insensitive regex safely (escape special regex chars)
const toRegex = (q) => new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");

// ==============================
// GLOBAL SEARCH
// GET /api/search?q=react
// ==============================
export const globalSearch = asyncHandler(async (req, res) => {
    const { q, page = 1, limit = 10 } = req.query;

    if (!q || !q.trim()) {
        throw new ApiError(400, "Search query is required");
    }

    const term = q.trim();
    const pattern = toRegex(term);

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Run all three searches in parallel
    const [rawPosts, rawUsers, rawTags] = await Promise.all([
        // ── Posts ────────────────────────────────────────────
        Post.find({
            isPublished: true,
            $or: [
                { title: pattern },
                { excerpt: pattern },
                { content: pattern },
                { slug: pattern },
            ],
        })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .select("title slug excerpt coverImage readingTime views commentsCount createdAt likes")
            .populate("author", AUTHOR_FIELDS)
            .lean(),

        // ── Users ────────────────────────────────────────────
        User.find({
            $or: [
                { username: pattern },
                { firstName: pattern },
                { lastName: pattern },
            ],
        })
            .sort({ username: 1 })
            .skip(skip)
            .limit(limitNum)
            .select("username firstName lastName bio profilePicture followers")
            .lean(),

        // ── Tags ─────────────────────────────────────────────
        Tag.find({
            $or: [
                { name: pattern },
                { slug: pattern },
            ],
        })
            .sort({ postsCount: -1 })
            .skip(skip)
            .limit(limitNum)
            .select("name slug description postsCount followers logo")
            .lean(),
    ]);

    // Derive computed fields
    const posts = rawPosts.map((p) => ({
        ...p,
        likesCount: p.likes.length,
    }));

    const users = rawUsers.map((u) => ({
        ...u,
        followersCount: u.followers.length,
    }));

    const tags = rawTags.map((t) => ({
        ...t,
        followersCount: t.followers.length,
    }));

    res.status(200).json(
        new ApiResponse(true, "Search results fetched successfully", {
            posts,
            users,
            tags,
            pagination: {
                page: pageNum,
                limit: limitNum,
            },
        })
    );
});

// ==============================
// SEARCH SUGGESTIONS
// GET /api/search/suggestions?q=re
// ==============================
export const searchSuggestions = asyncHandler(async (req, res) => {
    const { q } = req.query;

    if (!q || !q.trim()) {
        throw new ApiError(400, "Search query is required");
    }

    const term = q.trim();
    const pattern = toRegex(term);
    const LIMIT = 5;

    const [postSuggestions, userSuggestions, tagSuggestions] = await Promise.all([
        Post.find({ isPublished: true, title: pattern })
            .limit(LIMIT)
            .select("title slug coverImage")
            .lean(),

        User.find({ username: pattern })
            .limit(LIMIT)
            .select("username firstName lastName profilePicture")
            .lean(),

        Tag.find({ name: pattern })
            .limit(LIMIT)
            .select("name slug logo postsCount")
            .lean(),
    ]);

    res.status(200).json(
        new ApiResponse(true, "Suggestions fetched successfully", {
            posts: postSuggestions,
            users: userSuggestions,
            tags: tagSuggestions,
        })
    );
});
