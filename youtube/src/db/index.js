import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
export const connectDB = async () => {
  try {
    const MONGO_URI = `${process.env.MONGODB_URI}/${DB_NAME}`;
    const connectionInstance = await mongoose.connect(MONGO_URI);
    console.log(
      `\n🚀 MongoDB connected! DB Host: ${connectionInstance.connection.host}\n`
    );
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
