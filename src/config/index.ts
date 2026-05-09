import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

const config = {
  env: process.env.NODE_ENV === "development" ? "development" : "production",
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI as string,
  adminEmails: process.env.ADMIN_EMAILS?.split(",").map((email) => email.trim()) || [],

  bcryptSaltRounds: Number(process.env.BCRYPT_SALT_ROUNDS) || 10,

  jwt: {
    accessTokenSecret: process.env.ACCESS_TOKEN_SECRET as string,
    accessTokenExpires: process.env.ACCESS_TOKEN_EXPIRES ?? "15m",
    refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET as string,
    refreshTokenExpires: process.env.REFRESH_TOKEN_EXPIRES ?? "7d",
  },

  passwordResetTokenSecret: process.env.PASSWORD_RESET_TOKEN_SECRET as string,
  passwordResetTokenExpire: process.env.PASSWORD_RESET_TOKEN_EXPIRE ?? "10m",

  email: {
    hostMail: process.env.HOST_MAIL as string,
    appPassword: process.env.APP_PASSWORD as string,
    appName: process.env.APP_NAME ?? "API Boilerplate",
  },

  provider: {
    googleClientId: process.env.GOOGLE_CLIENT_ID,
    googleIosClientId: process.env.GOOGLE_IOS_CLIENT_ID,
    googleAndroidClientId: process.env.GOOGLE_ANDROID_CLIENT_ID,
    appleClientId: process.env.APPLE_CLIENT_ID,
  },

  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME as string,
    apiKey: process.env.CLOUDINARY_API_KEY as string,
    apiSecret: process.env.CLOUDINARY_API_SECRET as string,
    folder: process.env.CLOUDINARY_FOLDER ?? "api-boilerplate",
  },

  frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:3000",

  rateLimit: {
    window: process.env.RATE_LIMIT_WINDOW ?? "15m",
    max: Number(process.env.RATE_LIMIT_MAX) || 100,
    delay: Number(process.env.RATE_LIMIT_DELAY) || 50,
  },
};

export default config;
