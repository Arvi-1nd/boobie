
import QuizResult from "../models/QuizResult.js";
import { generateRoast } from "../services/roastService.js";

export const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body;

    // Validate answers
    if (!Array.isArray(answers) || answers.length !== 5) {
      return res.status(400).json({
        success: false,
        message: "Exactly five answers are required"
      });
    }

    if (
      !answers.every(
        (answer) =>
          typeof answer === "string" &&
          answer.trim().length > 0
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Every answer must be a non-empty string"
      });
    }

    // Generate roast
 // Generate personalised roast using the user's answers
const analysis = generateRoast(answers);

    // Save to MongoDB
const quizResult = await QuizResult.create({
  answers,
  roast: analysis.roast
});

    // Send response
   return res.status(201).json({
  success: true,
  id: quizResult._id,
  title: "FRIENDSHIP DIAGNOSIS 💀",
  message: analysis.roast,
  score: analysis.score,
  level: analysis.level,
  totalAnswers: quizResult.answers.length,
  status: quizResult.status
});

  } catch (error) {
    console.error("Submit quiz error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit quiz"
    });
  }
};

export const getQuizResults = async (req, res) => {
  try {
    const results = await QuizResult.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });

  } catch (error) {
    console.error("Get quiz results error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch quiz results"
    });
  }
};
