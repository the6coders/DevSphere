import mongoose from "mongoose";
import generateSlug from "../utils/generateSlug.js";

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
        },

        excerpt: {
            type: String,
            trim: true,
            default: "",
        },

        content: {
            type: String,
            required: true,
        },

        coverImage: {
            url: {
                type: String,
                default: "",
            },
            public_id: {
                type: String,
                default: "",
            },
        },

        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        tags: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Tag"
            },
        ],

        readingTime: {
            type: Number,
            default: 0,
        },

        views: {
            type: Number,
            default: 0,
        },

        likes: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        bookmarks: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        commentsCount: {
            type: Number,
            default: 0,
        },

        isPublished: {
            type: Boolean,
            default: false,
        },

        publishedAt: {
            type: Date,
        },
    },
    { timestamps: true }
);

// ──────────────────────────────────────────────
// Auto-generate unique slug when title changes
// ──────────────────────────────────────────────
postSchema.pre("save", async function () {
    if (!this.isModified("title")) return;

    const baseSlug = generateSlug(this.title);
    let slug = baseSlug;
    let count = 1;

    const PostModel = mongoose.model("Post");

    while (await PostModel.exists({ slug, _id: { $ne: this._id } })) {
        slug = `${baseSlug}-${count}`;
        count++;
    }

    this.slug = slug;
   // next();
});

// ──────────────────────────────────────────────
// Auto-calculate reading time when content changes
// ──────────────────────────────────────────────
postSchema.pre("save", function () {
    if (this.isModified("content")) {
        const WORDS_PER_MINUTE = 200;
        const wordCount = this.content.trim().split(/\s+/).length;
        this.readingTime = Math.ceil(wordCount / WORDS_PER_MINUTE);
    }
    // next(); // No need to call next() when not using the next parameter
});

const Post = mongoose.model("Post", postSchema);

export default Post;
