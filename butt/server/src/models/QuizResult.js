
import mongoose from "mongoose";

const quizResultSchema = new mongoose.Schema(
  {
    answers: {
      type: [String],
      required: true,
      validate: {
        validator: (answers) => answers.length === 5,
        message: "Exactly five answers are required"
      }
    },

    roast: {
      type: String,
      required: true
    },

    status: {
      type: String,
      default: "Unfortunately permanent ❤️"
    }
  },
  {
    timestamps: true
  }
);

const QuizResult = mongoose.model(
  "QuizResult",
  quizResultSchema
);

export default QuizResult;
