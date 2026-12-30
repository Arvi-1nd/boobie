
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import quizRoutes from "./routes/quizRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.CLIENT_URL
    ].filter(Boolean)
  })
);

app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Bestie.exe 💀",
    status: "Backend is running!"
  });
});

// API routes
app.use("/api/quiz-results", quizRoutes);

// Start application
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
