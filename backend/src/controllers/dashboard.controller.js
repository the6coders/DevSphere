import mongoose from "mongoose";
import Post from "../models/Post.js";
import User from "../models/user.model.js";
import Comment from "../models/Comment.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

const AUTHOR_FIELDS = "username firstName lastName profilePicture";

// ==============================
// OVERVIEW / STATS
// GET /api/dashboard/overview
// ==============================
export const getDashboardOverview = asyncHandler(async (req, res) => {
    const userId = req.user._id;

    const [stats, user] = await Promise.all([
        Post.aggregate([
            { $match: { author: userId } },
            {
                $group: {
                    _id: null,
                    totalPosts: { $sum: 1 },
                    publishedPosts: { $sum: { $cond: ["$isPublished", 1, 0] } },
                    draftPosts: { $sum: { $cond: ["$isPublished", 0, 1] } },
                    totalViews: { $sum: "$views" },
                    totalLikes: { $sum: { $size: "$likes" } },
                    totalComments: { $sum: "$commentsCount" },
                },
            },
        ]),
        User.findById(userId).select("bookmarks followers following"),
    ]);

    const s = stats[0] ?? {
        totalPosts: 0,
        publishedPosts: 0,
        draftPosts: 0,
        totalViews: 0,
        totalLikes: 0,
        totalComments: 0,
    };

    res.status(200).json(
        new ApiResponse(true, "Dashboard overview fetched successfully", {
            totalPosts: s.totalPosts,
            publishedPosts: s.publishedPosts,
            draftPosts: s.draftPosts,
            totalViews: s.totalViews,
            totalLikes: s.totalLikes,
            totalComments: s.totalComments,
            totalBookmarks: user.bookmarks.length,
            followersCount: user.followers.length,
            followingCount: user.following.length,
        })
    );
});

// ==============================
// MY POSTS
// GET /api/dashboard/posts
// ==============================
export const getDashboardPosts = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, search = "", sort = "latest" } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const filter = { author: req.user._id };
    if (search) {
        filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    }

    const sortMap = {
        latest: { createdAt: -1 },
        oldest: { createdAt: 1 },
        mostViewed: { views: -1 },
    };
    const sortQuery = sortMap[sort] ?? sortMap.latest;

    const [rawPosts, total] = await Promise.all([
        Post.find(filter)
            .sort(sortQuery)
            .skip(skip)
            .limit(limitNum)
            .select("title slug views likes commentsCount isPublished publishedAt createdAt coverImage tags excerpt")
            .populate("tags", "name slug")
            .lean(),
        Post.countDocuments(filter),
    ]);

    const posts = rawPosts.map((p) => ({
        ...p,
        likesCount: p.likes.length,
    }));

    res.status(200).json(
        new ApiResponse(true, "Dashboard posts fetched successfully", {
            posts,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        })
    );
});

// ==============================
// MY DRAFTS
// GET /api/dashboard/drafts
// ==============================
export const getDashboardDrafts = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10 } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const filter = { author: req.user._id, isPublished: false };

    const [posts, total] = await Promise.all([
        Post.find(filter)
            .sort({ updatedAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .select("title slug excerpt coverImage tags createdAt updatedAt readingTime")
            .populate("tags", "name slug")
            .lean(),
        Post.countDocuments(filter),
    ]);

    res.status(200).json(
        new ApiResponse(true, "Drafts fetched successfully", {
            posts,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        })
    );
});

// ==============================
// MY BOOKMARKS
// GET /api/dashboard/bookmarks
// ==============================
export const getDashboardBookmarks = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10 } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const user = await User.findById(req.user._id).select("bookmarks");
    if (!user) throw new ApiError(404, "User not found");

    const total = user.bookmarks.length;
    const ids = user.bookmarks.slice(skip, skip + limitNum);

    const rawPosts = await Post.find({ _id: { $in: ids } })
        .select("title slug excerpt coverImage tags author createdAt readingTime likes commentsCount")
        .populate("author", AUTHOR_FIELDS)
        .populate("tags", "name slug")
        .lean();

    // Preserve bookmark order (most recently bookmarked first)
    const ordered = ids
        .map((id) => rawPosts.find((p) => p._id.toString() === id.toString()))
        .filter(Boolean)
        .map((p) => ({ ...p, likesCount: p.likes.length }));

    res.status(200).json(
        new ApiResponse(true, "Bookmarks fetched successfully", {
            posts: ordered,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        })
    );
});

// ==============================
// READING HISTORY
// GET /api/dashboard/history
// ==============================
export const getDashboardHistory = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10 } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const user = await User.findById(req.user._id).select("viewHistory");
    if (!user) throw new ApiError(404, "User not found");

    const total = user.viewHistory.length;
    const ids = user.viewHistory.slice(skip, skip + limitNum);

    const posts = await Post.find({ _id: { $in: ids } })
        .select("title slug excerpt coverImage author createdAt readingTime views")
        .populate("author", AUTHOR_FIELDS)
        .lean();

    // Preserve history order (most recently viewed first)
    const ordered = ids
        .map((id) => posts.find((p) => p._id.toString() === id.toString()))
        .filter(Boolean);

    res.status(200).json(
        new ApiResponse(true, "Reading history fetched successfully", {
            posts: ordered,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        })
    );
});

// ==============================
// RECENT ACTIVITY
// GET /api/dashboard/activity
// ==============================
export const getDashboardActivity = asyncHandler(async (req, res) => {
    const { limit = 20 } = req.query;
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));

    const [recentPosts, recentComments] = await Promise.all([
        Post.find({ author: req.user._id })
            .sort({ updatedAt: -1 })
            .limit(limitNum)
            .select("title slug isPublished publishedAt views likes commentsCount updatedAt createdAt")
            .lean(),

        Comment.find({ author: req.user._id })
            .sort({ createdAt: -1 })
            .limit(limitNum)
            .select("content post createdAt")
            .populate("post", "title slug")
            .lean(),
    ]);

    const activities = [
        ...recentPosts.map((p) => ({
            type: p.isPublished ? "post_published" : "post_drafted",
            message: p.isPublished
                ? `Published "${p.title}"`
                : `Saved draft "${p.title}"`,
            data: {
                title: p.title,
                slug: p.slug,
                views: p.views,
                likesCount: p.likes.length,
                commentsCount: p.commentsCount,
                publishedAt: p.publishedAt,
            },
            createdAt: p.updatedAt,
        })),
        ...recentComments.map((c) => ({
            type: "comment_added",
            message: `Commented on "${c.post?.title ?? "a post"}"`,
            data: {
                content: c.content.substring(0, 120),
                post: c.post,
            },
            createdAt: c.createdAt,
        })),
    ];

    // Sort newest first and take top N
    activities.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const recent = activities.slice(0, limitNum);

    res.status(200).json(
        new ApiResponse(true, "Activity fetched successfully", recent)
    );
});
