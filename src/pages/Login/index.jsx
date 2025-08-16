import React from "react";
import LoginForm from "./LoginForm";
import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

const LoginPage = () => {
  const { authUser } = useAuth();

  // Redirect logged-in users to dashboard
  if (authUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return <LoginForm />;
};

export default LoginPage;
