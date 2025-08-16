import React, { useState } from "react";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import theme from "../../assets/theme";

const LoginForm = () => {
  const { login, error, setError, loading } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const onChangeUsername = (e) => {
    setUsername(e.target.value);
    if (error) setError(null);
  };
  const onChangePassword = (e) => {
    setPassword(e.target.value);
    if (error) setError(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }
    await login(username, password);
  };

  return (
    <form
      onSubmit={onSubmit}
      style={{
        background: theme.colors.white,
        maxWidth: 400,
        margin: "3rem auto",
        padding: theme.spacing.padding,
        borderRadius: theme.borderRadius,
        boxShadow: theme.boxShadow,
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
      noValidate
    >
      <h1 style={{ color: theme.colors.primary, textAlign: "center" }}>
        LifePro Healthcare Login
      </h1>

      <label style={{ fontWeight: "600" }} htmlFor="username">
        Username
      </label>
      <input
        type="text"
        id="username"
        value={username}
        onChange={onChangeUsername}
        style={{
          padding: "0.7rem",
          borderRadius: theme.borderRadius,
          border: `1px solid ${theme.colors.textSecondary}`,
          fontSize: "1rem",
        }}
        placeholder="Enter your username"
        autoComplete="username"
      />

      <label style={{ fontWeight: "600" }} htmlFor="password">
        Password
      </label>
      <input
        type="password"
        id="password"
        value={password}
        onChange={onChangePassword}
        style={{
          padding: "0.7rem",
          borderRadius: theme.borderRadius,
          border: `1px solid ${theme.colors.textSecondary}`,
          fontSize: "1rem",
        }}
        placeholder="Enter your password"
        autoComplete="current-password"
      />

      {error && (
        <div
          style={{
            color: theme.colors.error,
            fontWeight: "600",
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}

      <Button type="submit" disabled={loading}>
        {loading ? "Logging In..." : "Login"}
      </Button>
    </form>
  );
};

export default LoginForm;
