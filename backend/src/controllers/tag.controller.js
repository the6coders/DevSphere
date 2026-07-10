import mongoose from "mongoose";
import Tag from "../models/Tag.js";
import Post from "../models/Post.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { cloudinary } from "../middleware/upload.middleware.js";

const AUTHOR_FIELDS = "username firstName lastName profilePicture";

// ==============================
// CREATE TAG  (admin only)
// ==============================
export const createTag = asyncHandler(async (req, res) => {
    const { name, description, isFeatured } = req.body;

    if (!name || !name.trim()) {
        throw new ApiError(400, "Tag name is required");
    }

    const existing = await Tag.findOne({
        name: { $regex: `^${name.trim()}$`, $options: "i" },
    });
    if (existing) {
        throw new ApiError(409, "A tag with this name already exists");
    }

    const tagData = {
        name: name.trim(),
        description: description ?? "",
        isFeatured: isFeatured === "true" || isFeatured === true,
        createdBy: req.user._id,
        ...(req.file && { logo: { url: req.file.path, public_id: req.file.filename } }),
    };

    const tag = await Tag.create(tagData);

    res.status(201).json(
        new ApiResponse(true, "Tag created successfully", tag)
    );
});

// ==============================
// GET ALL TAGS
// ==============================
export const getAllTags = asyncHandler(async (req, res) => {
    const { page = 1, limit = 20, search = "" } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } },
        ];
    }

    const [rawTags, total] = await Promise.all([
        Tag.find(filter)
            .select("name slug description postsCount followers logo isFeatured")
            .sort({ postsCount: -1, name: 1 })
            .skip(skip)
            .limit(limitNum)
            .lean(),
        Tag.countDocuments(filter),
    ]);

    const tags = rawTags.map((t) => ({
        ...t,
        followersCount: t.followers.length,
    }));

    res.status(200).json(
        new ApiResponse(true, "Tags fetched successfully", {
            tags,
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
// GET TRENDING TAGS
// ==============================
export const getTrendingTags = asyncHandler(async (req, res) => {
    const { limit = 10 } = req.query;
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));

    const rawTags = await Tag.find()
        .select("name slug postsCount logo followers")
        .sort({ postsCount: -1 })
        .limit(limitNum)
        .lean();

    const tags = rawTags.map((t) => ({
        ...t,
        followersCount: t.followers.length,
    }));

    res.status(200).json(
        new ApiResponse(true, "Trending tags fetched successfully", tags)
    );
});

// ==============================
// GET SINGLE TAG (by slug) + related posts
// ==============================
export const getSingleTag = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const tag = await Tag.findOne({ slug });
    if (!tag) {
        throw new ApiError(404, "Tag not found");
    }

    const [posts, postsTotal] = await Promise.all([
        Post.find({ tags: tag._id, isPublished: true })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .select("title slug excerpt coverImage createdAt readingTime views")
            .populate("author", AUTHOR_FIELDS),
        Post.countDocuments({ tags: tag._id, isPublished: true }),
    ]);

    res.status(200).json(
        new ApiResponse(true, "Tag fetched successfully", {
            tag: {
                ...tag.toObject(),
                followersCount: tag.followers.length,
            },
            posts,
            pagination: {
                total: postsTotal,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(postsTotal / limitNum),
            },
        })
    );
});

// ==============================
// UPDATE TAG  (admin only)
// ==============================
export const updateTag = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid tag ID");
    }

    const tag = await Tag.findById(id);
    if (!tag) {
        throw new ApiError(404, "Tag not found");
    }

    const { name, description, isFeatured } = req.body;

    if (name !== undefined) tag.name = name.trim();
    if (description !== undefined) tag.description = description;
    if (isFeatured !== undefined) tag.isFeatured = isFeatured === "true" || isFeatured === true;

    if (req.file) {
        if (tag.logo?.public_id) {
            await cloudinary.uploader.destroy(tag.logo.public_id);
        }
        tag.logo = { url: req.file.path, public_id: req.file.filename };
    }

    await tag.save();

    res.status(200).json(
        new ApiResponse(true, "Tag updated successfully", tag)
    );
});

// ==============================
// DELETE TAG  (admin only)
// ==============================
export const deleteTag = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid tag ID");
    }

    const tag = await Tag.findById(id);
    if (!tag) {
        throw new ApiError(404, "Tag not found");
    }

    // TODO: delete logo from Cloudinary
    // if (tag.logo?.public_id) {
    //     await cloudinary.uploader.destroy(tag.logo.public_id);
    // }

    await tag.deleteOne();

    res.status(200).json(
        new ApiResponse(true, "Tag deleted successfully", null)
    );
});

// ==============================
// FOLLOW / UNFOLLOW TAG
// ==============================
export const followTag = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid tag ID");
    }

    const tag = await Tag.findById(id);
    if (!tag) {
        throw new ApiError(404, "Tag not found");
    }

    const userId = req.user._id.toString();
    const alreadyFollowing = tag.followers.some((f) => f.toString() === userId);

    if (alreadyFollowing) {
        tag.followers = tag.followers.filter((f) => f.toString() !== userId);
    } else {
        tag.followers.push(req.user._id);
    }

    await tag.save();

    res.status(200).json(
        new ApiResponse(
            true,
            alreadyFollowing ? "Unfollowed tag" : "Tag followed",
            {
                following: !alreadyFollowing,
                followersCount: tag.followers.length,
            }
        )
    );
});
