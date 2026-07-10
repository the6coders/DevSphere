import mongoose from "mongoose";
import generateSlug from "../utils/generateSlug.js";

const tagSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
        },

        description: {
            type: String,
            default: "",
            trim: true,
        },

        logo: {
            url: {
                type: String,
                default: "",
            },
            public_id: {
                type: String,
                default: "",
            },
        },

        postsCount: {
            type: Number,
            default: 0,
        },

        followers: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        isFeatured: {
            type: Boolean,
            default: false,
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    { timestamps: true }
);

// Auto-generate slug from name on save
tagSchema.pre("save", function () {
    if (this.isModified("name") || this.isNew) {
        this.slug = generateSlug(this.name);
    }
    // next(); // No need to call next() when not using the next parameter
});

const Tag = mongoose.model("Tag", tagSchema);

export default Tag;
