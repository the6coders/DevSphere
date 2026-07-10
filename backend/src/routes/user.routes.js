import express from "express";
import { setUploadFolder } from "../middleware/setUploadFolder.js";
import { upload } from "../middleware/upload.middleware.js";
import { getMyProfile, updateProfile, updateUserProfilePicture, getUserByUsername } from "../controllers/user.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();


router.get(
    "/me",
    protect,
    getMyProfile
);


router.patch("/updateProfile", protect, updateProfile);


// Update user profile picture
router.patch('/update/:id/profile-picture', protect, setUploadFolder("users/profile-pictures"), upload.single('profilePicture'), updateUserProfilePicture);

// Public profile by username — must be after all static paths
router.get('/:username', getUserByUsername);


export default router;