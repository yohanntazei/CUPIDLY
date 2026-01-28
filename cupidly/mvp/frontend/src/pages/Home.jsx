import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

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
      <div style={{ marginBottom: "20px" }}>
        <img
          src="/logo.png" // à remplacer par le vrai logo
          alt="Cupidly Logo"
          style={{ width: "120px", height: "120px" }}
        />
      </div>

      <h1
        style={{
          color: "#d63384",
          fontSize: "28px",
          textAlign: "center",
          marginBottom: "10px",
        }}
      >
        Rencontre d'abord leurs idées,<br /> ensuite leurs regards.
      </h1>

      <p
        style={{
          maxWidth: "600px",
          textAlign: "center",
          color: "#444",
          fontSize: "18px",
          lineHeight: "1.5",
          marginBottom: "40px",
        }}
      >
        Découvrez des personnes à travers leurs pensées et leurs passions.
      </p>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "40px",
        }}
      >
        {["Publiez !", "Discutez !", "Matchez !", "100% sécurisée"].map(
          (label) => (
            <button
              key={label}
              style={{
                backgroundColor: "#fff",
                border: "2px solid #d63384",
                color: "#d63384",
                padding: "12px 20px",
                borderRadius: "30px",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              {label}
            </button>
          )
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <button
          onClick={() => navigate("/register")}
          style={{
            backgroundColor: "#d63384",
            color: "white",
            padding: "15px 30px",
            borderRadius: "30px",
            border: "none",
            fontSize: "18px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Commencer l’aventure
        </button>

        <button
          onClick={() => navigate("/login")}
          style={{
            backgroundColor: "transparent",
            color: "#d63384",
            padding: "12px 30px",
            borderRadius: "30px",
            border: "2px solid #d63384",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          J’ai déjà un compte
        </button>
      </div>

      <footer
        style={{
          marginTop: "60px",
          color: "#777",
          fontSize: "14px",
        }}
      >
        © 2026 — Cupidly
      </footer>
    </div>
  );
}