import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ScoreReport = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { selected = {}, questionList = [] } = location.state || {};

    const score = questionList.reduce((acc, q, index) => {
        if (selected[index] === q.correctAnswer) acc++;
        return acc;
    }, 0);

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>🎉 Score Report</h2>
            <p style={styles.score}>
                You scored <strong>{score}</strong> out of <strong>{questionList.length}</strong>
            </p>

            <div style={styles.summary}>
                {questionList.map((q, index) => (
                    <div key={index} style={styles.questionItem}>
                        <p style={styles.questionText}>
                            {index + 1}. {q.questionTitle}
                        </p>

                        {/* Show all options */}
                        <ul>
                            {[q.option1, q.option2, q.option3, q.option4].map((opt, i) => (
                                <li
                                    key={i}
                                    style={{
                                        color:
                                            opt === q.correctAnswer
                                                ? "#28a745"
                                                : selected[index] === opt
                                                    ? "#dc3545"
                                                    : "#000",
                                    }}
                                >
                                    {opt} {opt === q.correctAnswer ? "✔️" : ""}
                                    {selected[index] === opt && selected[index] !== q.correctAnswer ? " ❌" : ""}
                                </li>
                            ))}
                        </ul>

                        <p>
                            Your Answer: {selected[index] || "Not Attempted"}
                            {selected[index] === q.correctAnswer ? " ✔️" : ""}
                            {selected[index] && selected[index] !== q.correctAnswer
                                ? ` ❌ (Correct: ${q.correctAnswer})`
                                : ""}
                        </p>
                    </div>
                ))}
            </div>

            <button style={styles.button} onClick={() => navigate("/user/dashboard")}>
                Back to Dashboard
            </button>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: "700px",
        margin: "4rem auto",
        padding: "2rem",
        borderRadius: "8px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    title: { textAlign: "center", marginBottom: "1rem", color: "#007bff" },
    score: { textAlign: "center", fontSize: "1.2rem", marginBottom: "2rem" },
    summary: { marginBottom: "2rem" },
    questionItem: { marginBottom: "1rem", borderBottom: "1px solid #eee", paddingBottom: "0.5rem" },
    questionText: { fontWeight: "bold" },
    button: {
        display: "block",
        margin: "0 auto",
        padding: "0.75rem 1.5rem",
        backgroundColor: "#007bff",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        fontWeight: "bold",
        cursor: "pointer",
    },
};

export default ScoreReport;
