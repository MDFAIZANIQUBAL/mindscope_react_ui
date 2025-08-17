import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { base_url } from "../../environment";
import { all_api_endpoint } from "../../api/api";

const Questionnaire = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { tech = "Java", level = "Easy" } = location.state || {};
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState({});
    const [questionList, setQuestionList] = useState([]);
    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const res = await fetch(
                    `${base_url}/question/generateByCategoryAndDifficulty?categoryName=${tech}&difficulty=${level}`,
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`, 
                        },
                    }
                );

                if (!res.ok) {
                    const errorData = await res.json();
                    Swal.fire({
                        title: "Error",
                        text: errorData.message || "Failed to fetch questions",
                        icon: "error",
                        confirmButtonColor: "#d33",
                    });
                    return;
                }

                const data = await res.json();
                setQuestionList(data);
            } catch (error) {
                Swal.fire({
                    title: "Error",
                    text: error.message,
                    icon: "error",
                    confirmButtonColor: "#d33",
                });
            }
        };

        fetchQuestions();
    }, [tech, level, token]);

    const handleOptionChange = (e) => {
        setSelected({ ...selected, [current]: e.target.value });
    };

    const handleNext = () => {
        if (current < questionList.length - 1) {
            setCurrent(current + 1);
        } else {
            navigate("/user/score", { state: { selected, questionList } });
        }
    };

    if (!questionList.length) return <p style={{ textAlign: "center" }}>Loading questions...</p>;

    const q = questionList[current];

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>
                Question {current + 1} of {questionList.length}
            </h2>
            <p style={styles.question}>{q.questionTitle}</p>
            <div style={styles.options}>
                {[q.option1, q.option2, q.option3, q.option4].map((opt, i) => (
                    <label key={i} style={styles.option}>
                        <input
                            type="radio"
                            name="option"
                            value={opt}
                            checked={selected[current] === opt}
                            onChange={handleOptionChange}
                            style={styles.radio}
                        />
                        {opt}
                    </label>
                ))}
            </div>
            <button onClick={handleNext} style={styles.button}>
                {current === questionList.length - 1 ? "Submit" : "Next"}
            </button>
        </div>
    );
};
const styles = {
    container: {
        maxWidth: "600px",
        margin: "4rem auto",
        padding: "2rem",
        backgroundColor: "#fff",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    title: {
        marginBottom: "1rem",
        color: "#007bff",
    },
    question: {
        fontSize: "1.2rem",
        marginBottom: "1rem",
    },
    options: {
        marginBottom: "1.5rem",
    },
    option: {
        display: "block",
        marginBottom: "0.75rem",
        fontSize: "1rem",
    },
    radio: {
        marginRight: "0.5rem",
    },
    button: {
        padding: "0.75rem 1.5rem",
        backgroundColor: "#007bff",
        color: "#fff",
        fontWeight: "bold",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
    },
};

export default Questionnaire;
