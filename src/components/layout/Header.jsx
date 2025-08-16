import React from "react";
import theme from "../../assets/theme";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { authUser, logout } = useAuth();

  return (
    <header
      style={{
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.padding,
        color: theme.colors.white,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: theme.boxShadow,
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "1.5rem" }}>
        LifePro Healthcare ERP
      </div>
      {authUser && (
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span>Welcome, {authUser.username} ({authUser.role})</span>
          <button
            onClick={logout}
            style={{
              backgroundColor: theme.colors.primaryDark,
              border: "none",
              color: theme.colors.white,
              padding: "0.5rem 1rem",
              borderRadius: theme.borderRadius,
              cursor: "pointer",
              fontWeight: "600",
              transition: "background-color 0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#b48d0a")}
            onMouseOut={(e) => (e.target.style.backgroundColor = theme.colors.primaryDark)}
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
