import mongoose from "mongoose";
import Post from "../models/Post.js";
import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { cloudinary } from "../middleware/upload.middleware.js";
import Tag from "../models/Tag.js";

const AUTHOR_FIELDS = "username firstName lastName profilePicture";

const buildCoverImage = (file) => ({
    url: file.path,
    public_id: file.filename,
});

const parseTags = (tags) => {
    if (!tags) return [];
    if (Array.isArray(tags)) return tags;
    try { return JSON.parse(tags); } catch { return [tags]; }
};

// Validate tag IDs exist in the database
const validateTags = async (tagIds) => {
    if (!tagIds?.length) return [];
    const found = await Tag.find({ _id: { $in: tagIds } }).select("_id");
    if (found.length !== tagIds.length) {
        throw new ApiError(400, "One or more tags are invalid");
    }
    return found.map((t) => t._id);
};

// ==============================
// CREATE POST
// ==============================
export const createPost = asyncHandler(async (req, res) => {
    const { title, excerpt, content, tags, isPublished } = req.body;

    const published = isPublished === "true" || isPublished === true;

    const parsedTagIds = parseTags(tags);
    const validatedTags = parsedTagIds.length ? await validateTags(parsedTagIds) : [];

    const postData = {
        title,
        excerpt,
        content,
        tags: validatedTags,
        author: req.user._id,
        isPublished: published,
        ...(published && { publishedAt: new Date() }),
        ...(req.file && { coverImage: buildCoverImage(req.file) }),
    };

    const post = await Post.create(postData);

    if (published && validatedTags.length) {
        await Tag.updateMany({ _id: { $in: validatedTags } }, { $inc: { postsCount: 1 } });
    }

    await post.populate("author", AUTHOR_FIELDS);

    res.status(201).json(
        new ApiResponse(true, "Post created successfully", post)
    );
});

// ==============================
// GET ALL POSTS
// ==============================
export const getAllPosts = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, search = "", sort = "latest" } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const filter = { isPublished: true };

    if (search) {
        filter.$or = [
            { title: { $regex: search, $options: "i" } },
            { excerpt: { $regex: search, $options: "i" } },
        ];
    }

    const sortMap = {
        latest: { createdAt: -1 },
        oldest: { createdAt: 1 },
        mostViewed: { views: -1 },
    };
    const sortQuery = sortMap[sort] ?? sortMap.latest;

    const userId = req.user?._id?.toString();

    const [rawPosts, total] = await Promise.all([
        Post.find(filter)
            .sort(sortQuery)
            .skip(skip)
            .limit(limitNum)
            .populate("author", AUTHOR_FIELDS)
            .populate("tags", "name slug")
            .lean(),
        Post.countDocuments(filter),
    ]);

    const posts = rawPosts.map((post) => ({
        ...post,
        likesCount: post.likes.length,
        isLiked: userId ? post.likes.some((id) => id.toString() === userId) : false,
    }));

    res.status(200).json(
        new ApiResponse(true, "Posts fetched successfully", {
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
// GET SINGLE POST (by slug)
// ==============================
export const getSinglePost = asyncHandler(async (req, res) => {
    const { slug } = req.params;

    const post = await Post.findOneAndUpdate(
        { slug, isPublished: true },
        { $inc: { views: 1 } },
        { new: true }
    ).populate("author", AUTHOR_FIELDS).populate("tags", "name slug").lean();

    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    // Non-blocking: track view history for authenticated users (max 50 entries)
    if (req.user) {
        User.findByIdAndUpdate(req.user._id, { $pull: { viewHistory: post._id } })
            .then(() =>
                User.findByIdAndUpdate(req.user._id, {
                    $push: { viewHistory: { $each: [post._id], $position: 0, $slice: 50 } },
                })
            )
            .catch(() => { });
    }

    const userId = req.user?._id?.toString();
    const postData = {
        ...post,
        likesCount: post.likes.length,
        isLiked: userId ? post.likes.some((id) => id.toString() === userId) : false,
    };

    res.status(200).json(
        new ApiResponse(true, "Post fetched successfully", postData)
    );
});

// ==============================
// GET POSTS BY AUTHOR
// ==============================
export const getPostsByAuthor = asyncHandler(async (req, res) => {
    const { username } = req.params;

    const user = await User.findOne({ username });
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const { page = 1, limit = 10 } = req.query;
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const filter = { author: user._id, isPublished: true };

    const [posts, total] = await Promise.all([
        Post.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .populate("author", AUTHOR_FIELDS),
        Post.countDocuments(filter),
    ]);

    res.status(200).json(
        new ApiResponse(true, "Author posts fetched successfully", {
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
// UPDATE POST
// ==============================
export const updatePost = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findById(id);
    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    if (post.author.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Not authorized to update this post");
    }

    const { title, excerpt, content, tags, isPublished } = req.body;

    if (title !== undefined) post.title = title;
    if (excerpt !== undefined) post.excerpt = excerpt;
    if (content !== undefined) post.content = content;
    if (tags !== undefined) post.tags = parseTags(tags);

    if (isPublished !== undefined) {
        post.isPublished = isPublished === "true" || isPublished === true;
        if (post.isPublished && !post.publishedAt) {
            post.publishedAt = new Date();
        }
    }

    if (req.file) {
        if (post.coverImage?.public_id) {
            await cloudinary.uploader.destroy(post.coverImage.public_id);
        }
        post.coverImage = buildCoverImage(req.file);
    }

    await post.save();
    await post.populate("author", AUTHOR_FIELDS);

    res.status(200).json(
        new ApiResponse(true, "Post updated successfully", post)
    );
});

// ==============================
// DELETE POST
// ==============================
export const deletePost = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findById(id);
    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    const isOwner = post.author.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
        throw new ApiError(403, "Not authorized to delete this post");
    }

    // TODO: delete cover image from Cloudinary
    // if (post.coverImage?.public_id) {
    //     await cloudinary.uploader.destroy(post.coverImage.public_id);
    // }

    await post.deleteOne();

    if (post.isPublished && post.tags.length) {
        await Tag.updateMany({ _id: { $in: post.tags } }, { $inc: { postsCount: -1 } });
    }

    res.status(200).json(
        new ApiResponse(true, "Post deleted successfully", null)
    );
});

// ==============================
// PUBLISH POST
// ==============================
export const publishPost = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findById(id);
    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    if (post.author.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Not authorized to publish this post");
    }

    post.isPublished = true;
    post.publishedAt = new Date();
    await post.save();

    if (post.tags.length) {
        await Tag.updateMany({ _id: { $in: post.tags } }, { $inc: { postsCount: 1 } });
    }

    res.status(200).json(
        new ApiResponse(true, "Post published successfully", post)
    );
});

// ==============================
// UNPUBLISH POST
// ==============================
export const unpublishPost = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findById(id);
    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    if (post.author.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Not authorized to unpublish this post");
    }

    post.isPublished = false;
    await post.save();

    if (post.tags.length) {
        await Tag.updateMany({ _id: { $in: post.tags } }, { $inc: { postsCount: -1 } });
    }

    res.status(200).json(
        new ApiResponse(true, "Post unpublished successfully", post)
    );
});

// ==============================
// INCREMENT VIEWS
// ==============================
export const incrementViews = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findByIdAndUpdate(
        id,
        { $inc: { views: 1 } },
        { new: true }
    );

    if (!post) {
        throw new ApiError(404, "Post not found");
    }

    res.status(200).json(
        new ApiResponse(true, "Views incremented", { views: post.views })
    );
});
