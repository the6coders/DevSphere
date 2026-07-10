import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const protect = async (req, res, next) => {
    let token;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer')) {
        token = authHeader.split(' ')[1];
    }
    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId).select('-password');

        if (!user) {
            return res.status(401).json({ message: 'Not authorized, user not found' });
        }

        if (user.isBlocked) {
            return res.status(403).json({ message: 'User is blocked' });
        }

        req.user = user;
        next();
    } catch {
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

//check if user is admin
export const authorizedAdmin = (req, res, next) => {
    if (req.user && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized, admin only' });
    }
    next();
};

// Optional protect — silently attaches req.user if a valid token is present
export const optionalProtect = async (req, _res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (authHeader?.startsWith('Bearer')) {
            const token = authHeader.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded.userId).select('-password');
            if (user && !user.isBlocked) req.user = user;
        }
    } catch {
        // Silent — unauthenticated requests proceed as guests
    }
    next();
};