import 'dotenv/config';

const required = (key, fallback = undefined) => {
    const value = process.env[key] || fallback;
    if (value === undefined) {
        throw new Error(`Environment variable ${key} is required`);
    }
    return value;
}

export const env = {
    nodeEnv: process.env.NODE_ENV || 'development',
    isProd: process.env.NODE_ENV === "production",
    port: parseInt(process.env.PORT || '5000', 10),


    mongoUrl: required('MONGO_URI'),
    frontendUrl: process.env.FRONTEND_URI || 'http://localhost:5173',

    coresOrigins: (process.env.CORS_ORIGINS || '')
        .split(',')
        .map(o => o.trim())
        .filter(Boolean),


    jwtAccessSecret: required('JWT_SECRET'),
    jwtExpiresIn: required('JWT_EXPIRES_IN', '7d'),

    cloudinaryApiKey: required('CLOUD_API_KEY'),
    cloudinaryApiSecretKey: required('CLOUD_API_SECRET_KEY'),
    cloudinaryCloudName: required('CLOUD_NAME'),

};
