import dotenv from "dotenv";
import { connectDB } from "./db/index.js";
import { app } from "./app.js";
dotenv.config();
const PORT = process.env.PORT || 8000;
(async () => {
  try {
    await connectDB();
    console.log("✅ MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`⚙️ Server is running on port: ${PORT}`);
    });
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    process.exit(1);
  }
})();
