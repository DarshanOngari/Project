import React from "react";
import { Navigate } from "react-router-dom";
const ProtectedRoutes = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const userrole = user?.role;
  const allowedRoles = Array.isArray(role) ? role : [role];
  if (!token || !allowedRoles.includes(userrole)) {
    return <Navigate to="/login" replace />;
  }
  return children;
};
export default ProtectedRoutes;
