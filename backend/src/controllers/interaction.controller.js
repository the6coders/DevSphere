import mongoose from "mongoose";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import createNotification from "../utils/createNotification.js";

const AUTHOR_FIELDS = "username firstName lastName profilePicture";

// ==============================
// TOGGLE POST LIKE
// ==============================
export const togglePostLike = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findById(id);
    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    const userId = req.user._id.toString();
    const alreadyLiked = post.likes.some((l) => l.toString() === userId);

    if (alreadyLiked) {
        post.likes = post.likes.filter((l) => l.toString() !== userId);
    } else {
        post.likes.push(req.user._id);
    }

    await post.save();

    if (!alreadyLiked) {
        createNotification({
            recipient: post.author,
            actor: req.user._id,
            type: "post_like",
            post: post._id,
            message: `${req.user.username} liked your post`,
        }).catch(() => { });
    }

    res.status(200).json(
        new ApiResponse(
            true,
            alreadyLiked ? "Post unliked" : "Post liked",
            { likesCount: post.likes.length, liked: !alreadyLiked }
        )
    );
});

// ==============================
// TOGGLE COMMENT LIKE
// ==============================
export const toggleCommentLike = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid comment ID");
    }

    const comment = await Comment.findById(id);
    if (!comment) {
        throw new ApiError(404, "Comment not found");
    }

    const userId = req.user._id.toString();
    const alreadyLiked = comment.likes.some((l) => l.toString() === userId);

    if (alreadyLiked) {
        comment.likes = comment.likes.filter((l) => l.toString() !== userId);
    } else {
        comment.likes.push(req.user._id);
    }

    await comment.save();

    if (!alreadyLiked) {
        createNotification({
            recipient: comment.author,
            actor: req.user._id,
            type: "comment_like",
            comment: comment._id,
            message: `${req.user.username} liked your comment`,
        }).catch(() => { });
    }

    res.status(200).json(
        new ApiResponse(
            true,
            alreadyLiked ? "Comment unliked" : "Comment liked",
            { likesCount: comment.likes.length, liked: !alreadyLiked }
        )
    );
});

// ==============================
// TOGGLE BOOKMARK
// ==============================
export const toggleBookmark = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findById(id);
    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    const user = await User.findById(req.user._id);
    const alreadyBookmarked = user.bookmarks.some((b) => b.toString() === id);

    if (alreadyBookmarked) {
        user.bookmarks = user.bookmarks.filter((b) => b.toString() !== id);
    } else {
        user.bookmarks.push(id);
    }

    await user.save();

    res.status(200).json(
        new ApiResponse(
            true,
            alreadyBookmarked ? "Bookmark removed" : "Post bookmarked",
            { bookmarked: !alreadyBookmarked }
        )
    );
});

// ==============================
// GET MY BOOKMARKS
// ==============================
export const getMyBookmarks = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const user = await User.findById(req.user._id).select("bookmarks");
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const total = user.bookmarks.length;
    const paginatedIds = user.bookmarks.slice(skip, skip + limitNum);

    const posts = await Post.find({ _id: { $in: paginatedIds } })
        .select("title slug excerpt coverImage tags author createdAt readingTime")
        .populate("author", AUTHOR_FIELDS);

    res.status(200).json(
        new ApiResponse(true, "Bookmarks fetched successfully", {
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
