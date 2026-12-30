
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import quizRoutes from "./routes/quizRoutes.js";

// Load environment variables
dotenv.config();

const app = express();

// ==================================
// MIDDLEWARE
// ==================================

// Allow frontend requests
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// ==================================
// HEALTH CHECK
// ==================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Bestie.exe 💀",
    status: "Backend is running!"
  });
});

// ==================================
// API ROUTES
// ==================================

app.use("/api/quiz-results", quizRoutes);

// ==================================
// 404 HANDLER
// ==================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// ==================================
// START SERVER
// ==================================

const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Bestie.exe server running on port ${PORT}`);
      console.log("💀 Friendship investigation system online!");
    });

  } catch (error) {
    console.error("❌ Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
