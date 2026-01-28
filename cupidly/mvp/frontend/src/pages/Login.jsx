import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/feed");
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#fdf2f8",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <img
        src="/logo.png"
        alt="Cupidly Logo"
        style={{ width: "100px", marginBottom: "10px" }}
      />

      <h1 style={{ color: "#d63384", fontSize: "32px", marginBottom: "10px" }}>
        Cupidly
      </h1>

      <p style={{ color: "#555", textAlign: "center", marginBottom: "30px" }}>
        Rencontre d'abord leurs idées,<br /> ensuite leurs regards.
      </p>

      <form
        onSubmit={handleLogin}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <input
          type="text"
          placeholder="Identifiant"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            background: "linear-gradient(to right, #d63384, #a832a6)",
            color: "white",
            padding: "12px",
            borderRadius: "30px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Se connecter
        </button>
      </form>

      <footer style={{ marginTop: "40px", color: "#777", fontSize: "14px" }}>
        © 2026 — Cupidly
      </footer>
    </div>
  );
}
