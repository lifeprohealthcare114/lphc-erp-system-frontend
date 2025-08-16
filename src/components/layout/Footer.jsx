import React from "react";
import theme from "../../assets/theme";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: theme.colors.secondary,
        color: theme.colors.white,
        textAlign: "center",
        padding: "0.75rem",
        position: "fixed",
        width: "100%",
        bottom: 0,
        boxShadow: "0 -2px 4px rgba(0,0,0,0.1)",
        fontSize: "0.9rem",
      }}
    >
      © 2025 LifePro Healthcare. All rights reserved.
    </footer>
  );
};

export default Footer;
