// import mongoose from "mongoose";
// import dotenv from "dotenv";

// dotenv.config();

// const connectDB = async () => {
//     try {
//         const connection = await mongoose.connect(process.env.MONGODB_URI);

//         console.log(
//             `✅ MongoDB Connected: ${connection.connection.host}`
//         );
//     } catch (error) {
//         console.error("❌ MongoDB Connection Failed");
//         console.error(error.message);

//         process.exit(1);
//     }
// };

// export default connectDB;


import mongoose from 'mongoose';
import { env } from './env.js';

// export const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log("MongoDB connected successfully");
//     } catch (error) {
//         console.error("Error connecting to MongoDB:", error);
//         process.exit(1);
//     }
// };

export async function connectDB() {
    mongoose.set('strictQuery', true);

    mongoose.connection.on('connected', () => console.log('MongoDB connected successfully ✅'));
    mongoose.connection.on('error', (err) => console.error('❌ MongoDB connection error:', err));
    mongoose.connection.on('disconnected', () => console.warn('❌ MongoDB disconnected,Attempting to reconnect... ❌'));

    const options = {
        autoIndex: !env.isProd,
        maxPoolSize: 50,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000
    };
    try {
        await mongoose.connect(env.mongoUrl, options);
    }
    catch (error) {
        console.error('❌ MongoDB connection error:', error);
        process.exit(1);
    }
}

export async function closeDB() {
    try {
        await mongoose.connection.close();
        console.log('MongoDB connection closed successfully ✅');
    } catch (error) {
        console.error('❌ Error during MongoDB shutdown:', error);
    }
}