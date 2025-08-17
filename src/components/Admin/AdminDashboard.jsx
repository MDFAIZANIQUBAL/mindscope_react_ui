import React from "react";

const AdminDashboard = () => {
    return (
        <div style={ styles.container }>
            <h2 style={ styles.title }>Admin Dashboard</h2>
            <p style={ styles.description }>
                This section allows admins to view user performance reports and test attempts. You will be
                able to filter results by technology, difficulty level, and users.
            </p>

            <div style={ styles.cardContainer }>
                <div style={ styles.card }>
                    <h4>Total Users</h4>
                    <p>--</p>
                </div>
                <div style={ styles.card }>
                    <h4>Tests Taken</h4>
                    <p>--</p>
                </div>
                <div style={ styles.card }>
                    <h4>Top Scorer</h4>
                    <p>--</p>
                </div>
            </div>

            <p style={ styles.note }>
                📌 Full reporting features like sorting, filtering, and PDF generation will be added soon.
            </p>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: "800px",
        margin: "4rem auto",
        padding: "2rem",
        backgroundColor: "#fff",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    title: {
        textAlign: "center",
        color: "#343a40",
        marginBottom: "1rem",
    },
    description: {
        textAlign: "center",
        color: "#555",
        fontSize: "1rem",
        marginBottom: "2rem",
    },
    cardContainer: {
        display: "flex",
        justifyContent: "space-around",
        gap: "1rem",
        flexWrap: "wrap",
        marginBottom: "2rem",
    },
    card: {
        flex: "1 1 30%",
        padding: "1rem",
        backgroundColor: "#f8f9fa",
        borderRadius: "6px",
        textAlign: "center",
        boxShadow: "0 1px 5px rgba(0, 0, 0, 0.05)",
    },
    note: {
        fontStyle: "italic",
        textAlign: "center",
        color: "#999",
    },
};

export default AdminDashboard;
