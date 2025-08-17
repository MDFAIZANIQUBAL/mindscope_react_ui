import React from "react";
import { Link } from "react-router-dom";

const UserDashboard = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>User Dashboard</h2>
      <p style={styles.subtitle}>Welcome! Choose an action below:</p>
      <Link to="/user/select" style={styles.button}>Start New Test</Link>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "4rem auto",
    padding: "2rem",
    textAlign: "center",
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    fontSize: "2rem",
    color: "#333",
  },
  subtitle: {
    margin: "1rem 0",
    color: "#666",
  },
  button: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#007bff",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "5px",
    fontWeight: "bold",
    display: "inline-block",
    marginTop: "1rem",
  },
};

export default UserDashboard;
