// File: src/components/common/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  if (role && role !== userRole) {
    // Logged in but role not authorized
    return <Navigate to="/unauthorized" replace />;
  }

  // Logged in and authorized
  return <>{children}</>;
};

export default ProtectedRoute;
