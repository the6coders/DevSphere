import mongoose from "mongoose";
import Comment from "../models/Comment.js";
import Post from "../models/Post.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import createNotification from "../utils/createNotification.js";

const AUTHOR_FIELDS = "username firstName lastName profilePicture";

// ==============================
// CREATE COMMENT
// ==============================
export const createComment = asyncHandler(async (req, res) => {
    const { postId, content } = req.body;

    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new ApiError(400, "Invalid post ID");
    }

    if (!content || !content.trim()) {
        throw new ApiError(400, "Content is required");
    }

    const post = await Post.findById(postId);
    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    const comment = await Comment.create({
        post: postId,
        author: req.user._id,
        content: content.trim(),
        parentComment: null,
    });

    await comment.populate("author", AUTHOR_FIELDS);

    await Post.findByIdAndUpdate(postId, { $inc: { commentsCount: 1 } });

    createNotification({
        recipient: post.author,
        actor: req.user._id,
        type: "comment",
        post: post._id,
        comment: comment._id,
        message: `${req.user.username} commented on your post`,
    }).catch(() => { });

    res.status(201).json(
        new ApiResponse(true, "Comment added successfully", comment)
    );
});

// ==============================
// REPLY TO COMMENT
// ==============================
export const replyToComment = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { content } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid comment ID");
    }

    if (!content || !content.trim()) {
        throw new ApiError(400, "Content is required");
    }

    const parentComment = await Comment.findById(id);
    if (!parentComment) {
        throw new ApiError(404, "Comment not found");
    }

    const reply = await Comment.create({
        post: parentComment.post,
        author: req.user._id,
        content: content.trim(),
        parentComment: id,
    });

    await reply.populate("author", AUTHOR_FIELDS);

    await Post.findByIdAndUpdate(parentComment.post, { $inc: { commentsCount: 1 } });

    createNotification({
        recipient: parentComment.author,
        actor: req.user._id,
        type: "reply",
        comment: reply._id,
        message: `${req.user.username} replied to your comment`,
    }).catch(() => { });

    res.status(201).json(
        new ApiResponse(true, "Reply added successfully", reply)
    );
});

// ==============================
// GET POST COMMENTS (nested tree)
// ==============================
export const getPostComments = asyncHandler(async (req, res) => {
    const { postId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const allComments = await Comment.find({ post: postId })
        .populate("author", AUTHOR_FIELDS)
        .sort({ createdAt: 1 })
        .lean();

    // Build nested tree in memory (single query, no recursion)
    const map = {};
    allComments.forEach((c) => {
        map[c._id.toString()] = { ...c, replies: [] };
    });

    const tree = [];
    allComments.forEach((c) => {
        if (c.parentComment) {
            const parent = map[c.parentComment.toString()];
            if (parent) {
                parent.replies.push(map[c._id.toString()]);
            }
        } else {
            tree.push(map[c._id.toString()]);
        }
    });

    res.status(200).json(
        new ApiResponse(true, "Comments fetched successfully", tree)
    );
});

// ==============================
// UPDATE COMMENT
// ==============================
export const updateComment = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { content } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid comment ID");
    }

    if (!content || !content.trim()) {
        throw new ApiError(400, "Content is required");
    }

    const comment = await Comment.findById(id);
    if (!comment) {
        throw new ApiError(404, "Comment not found");
    }

    if (comment.author.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Not authorized to update this comment");
    }

    comment.content = content.trim();
    comment.isEdited = true;
    comment.editedAt = new Date();
    await comment.save();

    await comment.populate("author", AUTHOR_FIELDS);

    res.status(200).json(
        new ApiResponse(true, "Comment updated successfully", comment)
    );
});

// ==============================
// DELETE COMMENT
// ==============================
export const deleteComment = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid comment ID");
    }

    const comment = await Comment.findById(id);
    if (!comment) {
        throw new ApiError(404, "Comment not found");
    }

    const isOwner = comment.author.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
        throw new ApiError(403, "Not authorized to delete this comment");
    }

    const hasReplies = await Comment.exists({ parentComment: id });

    if (hasReplies) {
        // Soft delete — preserve thread, replace content only
        comment.content = "[deleted]";
        await comment.save();
    } else {
        await comment.deleteOne();
        await Post.findByIdAndUpdate(comment.post, { $inc: { commentsCount: -1 } });
    }

    res.status(200).json(
        new ApiResponse(true, "Comment deleted successfully", null)
    );
});

