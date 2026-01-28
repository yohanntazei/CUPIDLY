import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function VerifyIdentity() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);

  const handleUpload = (e) => {
    setFile(e.target.files[0]);
  };

  const handleVerify = () => {
    // MVP : on accepte toujours
    console.log("Document reçu :", file?.name || "aucun");
    navigate("/feed");
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#fdf2f8",
        minHeight: "100vh",
        padding: "40px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h1 style={{ color: "#d63384", fontSize: "28px", marginBottom: "20px" }}>
        Vérification d'identité
      </h1>

      <p
        style={{
          textAlign: "center",
          maxWidth: "500px",
          marginBottom: "30px",
          color: "#555",
        }}
      >
        La vérification protège notre communauté et renforce la confiance entre
        les membres.
      </p>

      <ul
        style={{
          textAlign: "left",
          maxWidth: "500px",
          marginBottom: "30px",
          color: "#444",
        }}
      >
        <li>Créer un environnement sûr et authentique</li>
        <li>Réduire les faux profils et les arnaques</li>
        <li>Renforcer la confiance entre les membres</li>
      </ul>

      <label style={{ marginBottom: "10px", fontWeight: "bold" }}>
        Télécharger votre pièce d’identité
      </label>

      <input type="file" onChange={handleUpload} />

      <label style={{ marginTop: "20px" }}>
        Type de document :
        <select
          style={{
            marginLeft: "10px",
            padding: "5px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        >
          <option>Carte d’identité nationale</option>
          <option>Passeport</option>
          <option>Permis de conduire</option>
        </select>
      </label>

      <div style={{ display: "flex", gap: "15px", marginTop: "30px" }}>
        <button
          onClick={handleVerify}
          style={{
            backgroundColor: "#d63384",
            color: "white",
            padding: "12px 25px",
            borderRadius: "30px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Vérifier mon identité
        </button>

        <button
          onClick={() => navigate("/feed")}
          style={{
            backgroundColor: "transparent",
            color: "#d63384",
            border: "2px solid #d63384",
            padding: "12px 25px",
            borderRadius: "30px",
            cursor: "pointer",
          }}
        >
          Je vérifierai plus tard
        </button>
      </div>

      <footer style={{ marginTop: "40px", color: "#777", fontSize: "14px" }}>
        © 2026 — Cupidly
      </footer>
    </div>
  );
}