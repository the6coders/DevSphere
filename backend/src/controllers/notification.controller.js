import mongoose from "mongoose";
import Notification from "../models/Notification.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

// ==============================
// GET NOTIFICATIONS
// GET /api/notifications
// ==============================
export const getNotifications = asyncHandler(async (req, res) => {
    const { page = 1, limit = 20 } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [notifications, total] = await Promise.all([
        Notification.find({ recipient: req.user._id })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .populate("actor", "username firstName lastName profilePicture")
            .populate("post", "title slug")
            .populate("comment", "content"),
        Notification.countDocuments({ recipient: req.user._id }),
    ]);

    res.status(200).json(
        new ApiResponse(true, "Notifications fetched successfully", {
            notifications,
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
// GET UNREAD COUNT
// GET /api/notifications/unread-count
// ==============================
export const getUnreadCount = asyncHandler(async (req, res) => {
    const unreadCount = await Notification.countDocuments({
        recipient: req.user._id,
        isRead: false,
    });

    res.status(200).json(
        new ApiResponse(true, "Unread count fetched successfully", { unreadCount })
    );
});

// ==============================
// MARK SINGLE AS READ
// PATCH /api/notifications/:id/read
// ==============================
export const markAsRead = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid notification ID");
    }

    const notification = await Notification.findById(id);
    if (!notification) {
        throw new ApiError(404, "Notification not found");
    }

    if (notification.recipient.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Not authorized");
    }

    notification.isRead = true;
    await notification.save();

    res.status(200).json(
        new ApiResponse(true, "Notification marked as read", notification)
    );
});

// ==============================
// MARK ALL AS READ
// PATCH /api/notifications/read-all
// ==============================
export const markAllAsRead = asyncHandler(async (req, res) => {
    await Notification.updateMany(
        { recipient: req.user._id, isRead: false },
        { isRead: true }
    );

    res.status(200).json(
        new ApiResponse(true, "All notifications marked as read", null)
    );
});

// ==============================
// DELETE NOTIFICATION
// DELETE /api/notifications/:id
// ==============================
export const deleteNotification = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid notification ID");
    }

    const notification = await Notification.findById(id);
    if (!notification) {
        throw new ApiError(404, "Notification not found");
    }

    if (notification.recipient.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Not authorized");
    }

    await notification.deleteOne();

    res.status(200).json(
        new ApiResponse(true, "Notification deleted successfully", null)
    );
});
