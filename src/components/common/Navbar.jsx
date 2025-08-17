import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { base_url } from "../../environment";
import { all_api_endpoint } from "../../api/api";
import Swal from "sweetalert2";

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogout = async () => {
        try {
            const res = await fetch(`${base_url}${all_api_endpoint.logout}`, {
                method: "GET",
                credentials: "include",
            });
            const data = await res.text();

            localStorage.removeItem("token");
            localStorage.removeItem("role");

            Swal.fire({
                title: "Logged Out",
                text: data || "You have been logged out successfully",
                icon: "success",
                confirmButtonColor: "#28a745",
            }).then(() => navigate("/login"));
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: "Logout failed: " + error.message,
                icon: "error",
                confirmButtonColor: "#d33",
            });
        }
    };

    return (
        <header style={styles.navbar}>
            <div style={styles.logo}>MindScope Test</div>
            <nav style={styles.navLinks}>
                {token && (
                    <Link to="/" style={styles.link}>Home</Link>
                )}
                {!token && (
                    <>
                        <Link to="/login" style={styles.link}>
                            Login
                        </Link>
                        <Link to="/register" style={styles.link}>
                            Register
                        </Link>
                    </>
                )}
                {token && (
                    <button onClick={handleLogout} style={styles.logoutButton}>
                        Logout
                    </button>
                )}
            </nav>
        </header>
    );
};

const styles = {
    navbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #ddd",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
    },
    logo: {
        fontSize: "1.5rem",
        fontWeight: "bold",
        color: "#007bff",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    navLinks: {
        display: "flex",
        gap: "1.5rem",
    },
    link: {
        textDecoration: "none",
        color: "#333",
        fontSize: "1rem",
        fontWeight: "500",
    },
    logoutButton: {
        padding: "6px 12px",
        fontSize: "16px",
        backgroundColor: "#d33",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
    }
};

export default Navbar;

