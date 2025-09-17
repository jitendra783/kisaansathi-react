import React from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: JSX.Element;
}

function isAuthenticated(): boolean {
  // Replace with real auth logic (e.g., check token, user context)
  return Boolean(localStorage.getItem("authToken")); 
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  if (!isAuthenticated()) {
    // Not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }
  return children;
}
