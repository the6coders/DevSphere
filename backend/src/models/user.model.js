import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
        },

        lastName: {
            type: String,
            required: true,
            trim: true,
        },

        username: {
            type: String,
            unique: true,
            required: true,
            lowercase: true,
            trim: true,
            
        },

        email: {
            type: String,
            unique: true,
            required: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            select: false,
        },

        profilePicture: {
            url: {
                type: String,
                default: "",
            },
            public_id: {
                type: String,
                default: "",
            },
        },

        bio: {
            type: String,
            default: "",
        },

        location: {
            type: String,
            default: "",
        },

        company: {
            type: String,
            default: "",
        },

        skills: [
            {
                type: String,
            },
        ],

        social: {
            github: {
                type: String,
                default: "",
            },
            twitter: {
                type: String,
                default: "",
            },
            linkedin: {
                type: String,
                default: "",
            },
            website: {
                type: String,
                default: "",
            },
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },

        followers: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        following: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],
        bookmarks: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Post",
            },
        ],

        viewHistory: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Post",
            },
        ],

        isBlocked: {
            type: Boolean,
            default: false,
        },
    },

    {
        timestamps: true,
    }
);


const User = mongoose.model("User", userSchema);

export default User;