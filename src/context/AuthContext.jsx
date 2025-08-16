import React, { createContext, useState, useContext } from "react";
import { login as loginApi } from "../services/authService";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [authUser, setAuthUser] = useState(() => {
    const saved = sessionStorage.getItem("lifeproUser");
    return saved ? JSON.parse(saved) : null;
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (username, password) => {
    setLoading(true);
    setError(null);

    try {
      const user = await loginApi(username, password);
      setAuthUser(user);
      sessionStorage.setItem("lifeproUser", JSON.stringify(user));
      setLoading(false);

      switch (user.role) {
        case "ADMIN":
          navigate("/dashboard/admin");
          break;
        case "PRODUCTION_HEAD":
          navigate("/dashboard/production-head");
          break;
        case "BUSINESS_HEAD":
          navigate("/dashboard/business-head");
          break;
        case "ACCOUNTING_HEAD":
          navigate("/dashboard/accounting-head");
          break;
        case "R_AND_D_HEAD":
          navigate("/dashboard/rnd-head");
          break;
        case "HR_MANAGER":
          navigate("/dashboard/hr-manager");
          break;
        default:
          navigate("/");
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const logout = () => {
    setAuthUser(null);
    sessionStorage.removeItem("lifeproUser");
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ authUser, login, logout, error, setError, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
