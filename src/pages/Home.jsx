import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div style={ styles.container }>
            <h1 style={ styles.title }>Welcome to MindScope — Online Assessment System</h1>
            <p style={ styles.description }>
                Take technology-based assessments to evaluate your knowledge. Whether you're a student or an admin,
                access your dashboard to get started.
            </p>
            <div style={ styles.actions }>
                <Link to="/login" style={ styles.button }>Login</Link>
                <Link to="/register" style={ { ...styles.button, backgroundColor: "#4caf50" } }>Register</Link>
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: "3rem",
        textAlign: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
    },
    title: {
        fontSize: "2.5rem",
        color: "#333",
        marginBottom: "1rem",
    },
    description: {
        fontSize: "1.1rem",
        color: "#666",
        marginBottom: "2rem",
        maxWidth: "600px",
        margin: "auto",
    },
    actions: {
        display: "flex",
        justifyContent: "center",
        gap: "1rem",
        marginTop: "5px"
    },
    button: {
        padding: "0.75rem 1.5rem",
        backgroundColor: "#007bff",
        color: "#fff",
        borderRadius: "5px",
        textDecoration: "none",
        fontWeight: "bold",
    },
};

export default Home;
