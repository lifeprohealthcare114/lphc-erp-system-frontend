import React from "react";
import theme from "../../assets/theme";

const Button = ({ children, onClick, type = "button", disabled }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        backgroundColor: theme.colors.primary,
        color: theme.colors.white,
        border: "none",
        padding: "0.6rem 1.2rem",
        borderRadius: theme.borderRadius,
        fontWeight: "700",
        cursor: disabled ? "not-allowed" : "pointer",
        boxShadow: theme.boxShadow,
        transition: "background-color 0.3s ease",
      }}
      onMouseOver={(e) => !disabled && (e.target.style.backgroundColor = theme.colors.primaryDark)}
      onMouseOut={(e) => !disabled && (e.target.style.backgroundColor = theme.colors.primary)}
    >
      {children}
    </button>
  );
};

export default Button;
