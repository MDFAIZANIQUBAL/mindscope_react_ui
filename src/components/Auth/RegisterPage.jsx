import React, { useState } from "react";
import { base_url } from "../../environment";
import { all_api_endpoint } from "../../api/api";
import Swal from "sweetalert2";

const RegisterPage = () => {
  const api = all_api_endpoint;
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  //====== handle change 
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // ========= handle Save function 
  const handleSubmit = async (e) => {
    e.preventDefault();

    //==== Validation
    const { username, email, password } = formData;
    if (!username || !email || !password) {
      return Swal.fire({
        title: "Validation Error!",
        text: "All fields are required.",
        icon: "warning",
        confirmButtonColor: "#ffc107",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Swal.fire({
        title: "Invalid Email!",
        text: "Please enter a valid email address.",
        icon: "warning",
        confirmButtonColor: "#ffc107",
      });
    }

    if (password.length < 6) {
      return Swal.fire({
        title: "Weak Password!",
        text: "Password must be at least 6 characters.",
        icon: "warning",
        confirmButtonColor: "#ffc107",
      });
    }

    //=== Submit if validation passes
    try {
      const res = await fetch(`${base_url}${api.userRegr}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // parse JSON response
      const data = await res.json();

      // Show dynamic message for success or error
      if (res.ok) {
        Swal.fire({
          title: "Success!",
          text: data.message || "User created successfully",
          icon: "success",
          confirmButtonColor: "#28a745",
        });
        setFormData({ username: "", email: "", password: "" });
      } else if (res.status === 400) {
        Swal.fire({
          title: "Validation Error!",
          text: data.message || "Duplicate or invalid input",
          icon: "warning",
          confirmButtonColor: "#ffc107",
        });
      } else if (res.status === 500) {
        Swal.fire({
          title: "Server Error!",
          text: data.message || "Something went wrong on server",
          icon: "error",
          confirmButtonColor: "#d33",
        });
      } else {
        Swal.fire({
          title: "Error!",
          text: data.message || "Something went wrong",
          icon: "error",
          confirmButtonColor: "#d33",
        });
      }

    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: error.message,
        icon: "error",
        confirmButtonColor: "#d33",
      });
    }
  };



  //========== JSX Return 
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Register for MindScope Test</h2>
      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "4rem auto",
    padding: "2rem",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    marginBottom: "1.5rem",
    color: "#28a745",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    padding: "0.75rem",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "0.75rem",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default RegisterPage;
