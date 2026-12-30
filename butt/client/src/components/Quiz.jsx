
import { useState } from "react";
import { questions } from "../data/questions";

function Quiz({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const question = questions[currentQuestion];

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);

    const updatedAnswers = [...answers, answer];

    setTimeout(() => {
      setAnswers(updatedAnswers);
      setSelectedAnswer(null);

      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion((previous) => previous + 1);
      } else {
        onComplete(updatedAnswers);
      }
    }, 250);
  };

  return (
    <section className="verification quiz-card">

      <div className="quiz-top">
        <span className="quiz-label">FRIENDSHIP INTERROGATION</span>
        <span className="quiz-number">
          {String(currentQuestion + 1).padStart(2, "0")} / 
          {String(questions.length).padStart(2, "0")}
        </span>
      </div>

      <div className="quiz-progress-track">
        <div
          className="quiz-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="quiz-content" key={currentQuestion}>

        <p className="quiz-step">
          QUESTION {currentQuestion + 1}
        </p>

        <h2 className="quiz-question">
          {question.question}
        </h2>

        <p className="quiz-subtitle">
          Be honest. We already know the truth. 👀
        </p>

        <div className="quiz-options">
          {question.options.map((option, index) => (
            <button
              type="button"
              key={index}
              className={`quiz-option ${
                selectedAnswer === option ? "selected" : ""
              }`}
              onClick={() => handleAnswer(option)}
              disabled={selectedAnswer !== null}
            >
              <span className="option-number">
                0{index + 1}
              </span>

              <span className="option-text">
                {option}
              </span>

              <span className="option-arrow">→</span>
            </button>
          ))}
        </div>

      </div>

      <div className="quiz-footer">
        <span>BESTIE.EXE SECURITY SYSTEM</span>
        <span>CONFIDENTIAL 💀</span>
      </div>

    </section>
  );
}

export default Quiz;
