import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

// ==============================
// REGISTER USER
// ==============================
export const registerUser = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            username,
            email,
            password,
        } = req.body;


        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [
                { email },
                { username }
            ]
        });


        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User with this email or username already exists",
            });
        }


        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);


        // Create user
        const user = await User.create({
            firstName,
            lastName,
            username,
            email,
            password: hashedPassword,
        });
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                username: user.username,
                email: user.email,
            },
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};



// ==============================
// LOGIN USER
// ==============================
export const loginUser = async (req, res) => {

    try {

        const {email, username, password} = req.body;

        // find user by email or username
        const user = await User.findOne({ $or: [{ email }, { username }] })
            .select("+password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Invalid email, username, or password"
            });
        }
        // Compare password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );


        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email, username, or password"
            });
        }

        // Generate JWT token
        const token = generateToken(user._id, user.role);

        res.status(200).json({

            success: true,
            message: "Login successful",

            token,

            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                username: user.username,
                email: user.email,
                role: user.role,
                profilePicture: user.profilePicture,
            }

        });



    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};