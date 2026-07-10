import User from "../models/user.model.js";
import { cloudinary } from '../middleware/upload.middleware.js';

// ==============================
// GET USER BY USERNAME (public)
// ==============================
export const getUserByUsername = async (req, res) => {
    try {
        const { username } = req.params;
        const user = await User.findOne({ username })
            .select("-password")
            .populate("followers", "username profilePicture")
            .populate("following", "username profilePicture");

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
// ==============================
// GET CURRENT USER PROFILE
// ==============================

export const getMyProfile = async (req, res) => {
    try {

        const user = await User.findById(req.user._id)
            .populate("followers", "username profilePicture")
            .populate("following", "username profilePicture");


        res.status(200).json({
            success: true,
            user,
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ==============================
// UPDATE PROFILE
// ==============================

export const updateProfile = async (req, res) => {
    try {

        const {
            bio,
            location,
            company,
            skills,
            social,
        } = req.body;


        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            {
                bio,
                location,
                company,
                skills,
                social,

            },
            {
                returnDocument: "after",
            }
        ).select("-password");


        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: updatedUser,
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

const buildImage = (file) => {
    if (!file) return undefined;

    return {
        url: file.path,
        public_id: file.filename
    };
};

export const updateUserProfilePicture = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image"
            });
        }

        if (user.profilePicture?.public_id) {
            await cloudinary.uploader.destroy(
                user.profilePicture.public_id
            );
        }
        user.profilePicture = buildImage(req.file);
        await user.save();

        res.status(200).json({
            success: true,
            message: "Profile picture updated successfully",
            profilePicture: user.profilePicture
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating profile picture",
            error: error.message
        });
    }
};