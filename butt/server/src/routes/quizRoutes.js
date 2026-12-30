
import express from "express";

import {
  submitQuiz,
  getQuizResults
} from "../controllers/quizController.js";

const router = express.Router();

// Submit quiz
router.post("/", submitQuiz);

// Get all quiz results
router.get("/", getQuizResults);

export default router;