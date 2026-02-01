import { useState } from "react";
import { motion } from "framer-motion";
import SexButton from "./SexButton";

function CreateProfileScreen({ onBack, onComplete }) {
  const [username, setUsername] = useState("");
  const [sex, setSex] = useState(null);
  const [bio, setBio] = useState("");
  const [interestInput, setInterestInput] = useState("");
  const [interests, setInterests] = useState(["Musique", "Voyages", "Lecture"]);
  const [firstPost, setFirstPost] = useState("");

  const addInterest = () => {
    const value = interestInput.trim();
    if (!value) return;
    if (interests.includes(value)) return;
    setInterests((prev) => [...prev, value]);
    setInterestInput("");
  };

  const removeInterest = (item) => {
    setInterests((prev) => prev.filter((i) => i !== item));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!username || !sex || !bio || interests.length === 0) {
      alert("Merci de remplir les champs obligatoires.");
      return;
    }

    const data = { username, sex, bio, interests, firstPost };
    onComplete(data);
  };

  return (
    <>
      <header className="header-bar">
        <button className="back-button" onClick={onBack}>
          ←
        </button>
        <div className="header-center">
          <h2>Créez votre profil</h2>
          <div className="dots">
            <span className="dot dot-active" />
            <span className="dot" />
          </div>
        </div>
        <div className="back-button back-placeholder" />
      </header>

      <span className="form">Photo de profil</span>
      <section className="profile-photo">
        <div className="photo-circle">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'flex-start' }}>
            <img src="/telecharger-icon.png" alt="Télécharger" className="photo-icon" style={{width: 90, height: 90}} />
            <img src="/telecharger.png" alt="Télécharger" style={{cursor: 'pointer'}} />
          </div>
        </div>
        <p className="hint" style={{ textAlign: 'left' }}>Optionnel – Vos idées parlent d'abord</p>
      </section>

      <form className="form" onSubmit={submit}>
        <label className="field">
          <span>Nom d'utilisateur *</span>
          <input
            type="text"
            placeholder="@nomutilisateur"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>

        <div className="field">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>Sexe *</span>
            <div className="sex-row">
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={sex === "homme"}
                  onChange={() => setSex(sex === "homme" ? "" : "homme")}
                />
                Homme
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={sex === "femme"}
                  onChange={() => setSex(sex === "femme" ? "" : "femme")}
                />
                Femme
              </label>
            </div>
          </div>
        </div>

        <label className="field">
          <span>Biographie courte *</span>
          <textarea
            rows={3}
            maxLength={160}
            placeholder="Parle de nous de toi..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
          <small className="counter">{bio.length} / 160 caractères</small>
        </label>

        <div className="field">
          <span>Centres d'intérêt *</span>
          <div className="interest-row">
            <input
              type="text"
              placeholder="Ajouter un centre d'intérêt"
              value={interestInput}
              onChange={(e) => setInterestInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addInterest();
                }
              }}
            />
            <button
              type="button"
              className="btn btn-secondary small"
              onClick={addInterest}
            >
              Ajoutez
            </button>
          </div>
          <div className="chips">
            {interests.map((item) => (
              <motion.button
                key={item}
                type="button"
                className="chip"
                onClick={() => removeInterest(item)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
              >
                {item} ✕
              </motion.button>
            ))}
          </div>
        </div>

        <label className="field">
          <span>Écrivez votre première publication</span>
          <textarea
            rows={3}
            placeholder="Raconte ta vie quoi...."
            value={firstPost}
            onChange={(e) => setFirstPost(e.target.value)}
          />
        </label>

        <motion.button
          type="submit"
          className="btn btn-gradient full"
          whileTap={{ scale: 0.96 }}
        >
          Continuer
        </motion.button>
      </form>

      <footer className="footer">©2026 - Cupidly</footer>
    </>
  );
}

export default CreateProfileScreen;
