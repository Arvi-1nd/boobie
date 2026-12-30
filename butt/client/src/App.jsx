import { useState, useEffect } from "react";
import "./App.css";
import Quiz from "./components/Quiz";

const scanMessages = [
  "Initialising friendship scanner...",
  "Checking attitude........ DONE",
  "Measuring drama levels........ DONE",
  "Testing loyalty........ DONE",
  "Scanning patience........ DONE",
  "Detecting nonsense........ DONE",
  "WARNING: CRITICAL DRAMA DETECTED 💀",
  "Generating final friendship report...",
];

function App() {
  const API_URL = import.meta.env.VITE_API_URL;
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const [pendingResult, setPendingResult] = useState(null);
  const [scanIndex, setScanIndex] = useState(0);

  // Move through the scanning messages
  useEffect(() => {
    if (!loading || !pendingResult) return;

    if (scanIndex >= scanMessages.length - 1) {
      const timer = setTimeout(() => {
        setResult(pendingResult);
        setPendingResult(null);
        setLoading(false);
      }, 700);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setScanIndex((previous) => previous + 1);
    }, 600);

    return () => clearTimeout(timer);
  }, [loading, pendingResult, scanIndex]);

  const handleQuizComplete = async (answers) => {
    try {
      setLoading(true);
      setScanIndex(0);

      if (!API_URL) {
        throw new Error("VITE_API_URL is not configured");
      }

      const response = await fetch(`${API_URL}/api/quiz-results`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ answers }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Server error: ${response.status}`);
      }

      setPendingResult(data);
    } catch (error) {
      console.error("API Error:", error);

      setLoading(false);
      setPendingResult(null);

      alert(`Something went wrong: ${error.message}`);
    }
  };

  const handleWhatsAppShare = () => {
    const shareText = `
💀 BESTIE.EXE - FRIENDSHIP DIAGNOSIS

${result.title}

${result.level || "Friendship analysis complete"}

${result.message}

Friendship score: ${result.score ?? "N/A"}
Questions answered: ${result.totalAnswers}

${result.status}

Think you can survive this investigation? 😭
  `;

    const whatsappURL = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const handleRestart = () => {
    setResult(null);
    setPendingResult(null);
    setStarted(false);
    setLoading(false);
    setScanIndex(0);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Bestie.exe 💀</h2>
        <span>Friendship Security System</span>
      </nav>

      <main className="hero">
        {!started && !result && (
          <div className="verification">
            <h1>Hey Bestie 😭</h1>
            <p>Ready for interrogation?</p>

            <button onClick={() => setStarted(true)}>
              Start investigation 💀
            </button>
          </div>
        )}

        {started &&
          !result &&
          (loading ? (
            <div className="verification scanner">
              <div className="scanner-icon">🔍</div>

              <h2>AI FRIENDSHIP SCANNER</h2>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${((scanIndex + 1) / scanMessages.length) * 100}%`,
                  }}
                />
              </div>

              <h3>
                {Math.round(((scanIndex + 1) / scanMessages.length) * 100)}%
              </h3>

              <p className="scan-message">
                {pendingResult
                  ? scanMessages[scanIndex]
                  : "Connecting to friendship database..."}
              </p>

              <p className="warning">
                ⚠ Your friendship is under investigation.
              </p>
            </div>
          ) : (
            <Quiz onComplete={handleQuizComplete} />
          ))}

        {result && (
          <div className="verification result-card">
            <div className="result-icon">💀</div>

            <span className="result-label">INVESTIGATION COMPLETE</span>

            <h1>{result.title}</h1>

            <div className="result-level">
              {result.level || "FRIENDSHIP ANALYSED"}
            </div>

            <div className="result-score">
              <span>FRIENDSHIP MENACE SCORE</span>
              <strong>{result.score ?? "—"}</strong>
              <small>Based on five extremely serious questions 😂</small>
            </div>

            <div className="result-message">
              <span>THE OFFICIAL VERDICT</span>
              <h2>{result.message}</h2>
            </div>

            <p className="result-answers">
              Questions answered: {result.totalAnswers}
            </p>

            <div className="result-status">❤️ {result.status}</div>

            <button className="whatsapp-button" onClick={handleWhatsAppShare}>
              <span>↗</span> Expose this bestie on WhatsApp
            </button>

            <button className="restart-button" onClick={handleRestart}>
              Investigate again 🔄
            </button>

            <p className="result-footer">
              BESTIE.EXE · CASE CLOSED... FOR NOW.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
