import ApiError from "../utils/ApiError.js";

// ==============================
// VALIDATE CREATE POST
// ==============================
export const validateCreatePost = (req, _res, next) => {
    const { title, content } = req.body;

    if (!title || !title.trim()) {
        return next(new ApiError(400, "Title is required"));
    }

    if (title.trim().length < 5) {
        return next(new ApiError(400, "Title must be at least 5 characters"));
    }

    if (title.trim().length > 200) {
        return next(new ApiError(400, "Title cannot exceed 200 characters"));
    }

    if (!content || !content.trim()) {
        return next(new ApiError(400, "Content is required"));
    }

    if (content.trim().length < 50) {
        return next(new ApiError(400, "Content must be at least 50 characters"));
    }

    next();
};

// ==============================
// VALIDATE UPDATE POST
// ==============================
export const validateUpdatePost = (req, _res, next) => {
    const { title, content } = req.body;

    if (title !== undefined) {
        if (!title.trim()) {
            return next(new ApiError(400, "Title cannot be empty"));
        }
        if (title.trim().length < 5) {
            return next(new ApiError(400, "Title must be at least 5 characters"));
        }
        if (title.trim().length > 200) {
            return next(new ApiError(400, "Title cannot exceed 200 characters"));
        }
    }

    if (content !== undefined && !content.trim()) {
        return next(new ApiError(400, "Content cannot be empty"));
    }

    next();
};
