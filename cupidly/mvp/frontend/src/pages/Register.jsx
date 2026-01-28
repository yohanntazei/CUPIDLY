import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [gender, setGender] = useState("Femme");
  const [bio, setBio] = useState("");
  const [interests, setInterests] = useState(["Musique", "Voyages", "Lecture"]);
  const [newInterest, setNewInterest] = useState("");
  const [firstPost, setFirstPost] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);

  const handleAddInterest = () => {
    if (newInterest.trim() && !interests.includes(newInterest.trim())) {
      setInterests([...interests, newInterest.trim()]);
      setNewInterest("");
    }
  };

  const handlePhotoUpload = (e) => {
    setProfilePhoto(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // MVP : aucune validation backend, on passe directement à la vérification
    navigate("/verify");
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
        Créez votre profil
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          width: "100%",
          maxWidth: "500px",
        }}
      >
        {/* Photo de profil */}
        <label>
          Photo de profil
          <input type="file" onChange={handlePhotoUpload} />
        </label>
        <small style={{ color: "#777" }}>
          Optionnel — Vos idées parlent d’abord
        </small>

        {/* Nom d’utilisateur */}
        <label>
          Nom d’utilisateur *
          <input
            type="text"
            placeholder="@nomutilisateur"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginTop: "5px",
            }}
          />
        </label>

        {/* Sexe */}
        <label>
          Sexe :
          <div style={{ display: "flex", gap: "20px", marginTop: "5px" }}>
            <label>
              <input
                type="radio"
                value="Homme"
                checked={gender === "Homme"}
                onChange={(e) => setGender(e.target.value)}
              />
              Homme
            </label>
            <label>
              <input
                type="radio"
                value="Femme"
                checked={gender === "Femme"}
                onChange={(e) => setGender(e.target.value)}
              />
              Femme
            </label>
          </div>
        </label>

        {/* Biographie courte */}
        <label>
          Biographie courte *
          <textarea
            placeholder="Parle de nous de toi..."
            value={bio}
            onChange={(e) => setBio(e.target.value.slice(0, 160))}
            required
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginTop: "5px",
              resize: "none",
              height: "80px",
            }}
          />
          <small>{bio.length} / 160 caractères</small>
        </label>

        {/* Centres d’intérêt */}
        <label>
          Centres d’intérêt *
          <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
            <input
              type="text"
              placeholder="Ajoutez un centre"
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
            <button
              type="button"
              onClick={handleAddInterest}
              style={{
                backgroundColor: "#d63384",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "10px 15px",
                cursor: "pointer",
              }}
            >
              Ajouter
            </button>
          </div>

          <div
            style={{
              marginTop: "10px",
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            {interests.map((interest, index) => (
              <span
                key={index}
                style={{
                  backgroundColor: "#fff",
                  border: "1px solid #d63384",
                  color: "#d63384",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "14px",
                }}
              >
                {interest}
              </span>
            ))}
          </div>
        </label>

        {/* Première publication */}
        <label>
          Écrivez votre première publication
          <textarea
            placeholder="Raconte ta vie quoi..."
            value={firstPost}
            onChange={(e) => setFirstPost(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginTop: "5px",
              resize: "none",
              height: "80px",
            }}
          />
        </label>

        {/* Bouton continuer */}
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
            fontSize: "16px",
          }}
        >
          Continuer
        </button>
      </form>

      <footer style={{ marginTop: "40px", color: "#777", fontSize: "14px" }}>
        © 2026 — Cupidly
      </footer>
    </div>
  );
}
