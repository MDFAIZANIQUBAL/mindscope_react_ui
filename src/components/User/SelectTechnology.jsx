import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SelectTechnology = () => {
  const navigate = useNavigate();

  // Dynamic state, no hardcoded default
  const [tech, setTech] = useState("");
  const [level, setLevel] = useState("");

  // Options arrays (can come from API too)
  const technologies = ["Java", "React"];
  const levels = ["Easy", "Medium", "Tough"];

  const handleStart = () => {
    if (!tech || !level) {
      alert("Please select both technology and level");
      return;
    }
    navigate("/user/test", { state: { tech, level } });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Select Technology & Difficulty Level</h2>

      <div style={styles.formGroup}>
        <label style={styles.label}>Technology:</label>
        <select
          value={tech}
          onChange={(e) => setTech(e.target.value)}
          style={styles.select}
        >
          <option value="">-- Select Technology --</option>
          {technologies.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Level:</label>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          style={styles.select}
        >
          <option value="">-- Select Level --</option>
          {levels.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      <button onClick={handleStart} style={styles.button}>
        Start Test
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "500px",
    margin: "4rem auto",
    padding: "2rem",
    borderRadius: "8px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: { marginBottom: "2rem", textAlign: "center", color: "#333" },
  formGroup: { marginBottom: "1.5rem" },
  label: { display: "block", marginBottom: "0.5rem", fontWeight: "bold" },
  select: { width: "100%", padding: "0.6rem", fontSize: "1rem", borderRadius: "5px", border: "1px solid #ccc" },
  button: { width: "100%", padding: "0.75rem", backgroundColor: "#28a745", color: "#fff", fontWeight: "bold", border: "none", borderRadius: "5px", cursor: "pointer" },
};

export default SelectTechnology;
