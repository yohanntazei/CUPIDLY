import { useState } from "react";
import { motion } from "framer-motion";

function VerifyIdentityScreen({ onBack, onComplete, onSkip }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [documentType, setDocumentType] = useState("national-id");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ["application/pdf", "image/jpeg", "image/png", "image/jpg"];
      if (validTypes.includes(file.type)) {
        setSelectedFile(file);
      } else {
        alert("Format non supporté. Veuillez télécharger un PDF, JPEG ou PNG.");
      }
    }
  };

  const handleVerify = () => {
    if (!selectedFile) {
      alert("Veuillez télécharger un document avant de continuer.");
      return;
    }
    onComplete({ documentType, fileName: selectedFile.name });
  };

  return (
    <>
      <header className="header-bar">
        <button className="back-button" onClick={onBack}>
          ←
        </button>
        <div className="header-center">
          <h2>Vérification d'identité</h2>
          <div className="dots">
            <span className="dot" />
            <span className="dot dot-active" />
          </div>
        </div>
        <div className="back-button back-placeholder" />
      </header>

      <div className="verify-content">
        <div className="verify-icon">
          <img src="/verif-icon.png" alt="Vérification" className="shield-icon" style={{width: 60, height: 60}} />
        </div>

        <div className="info-card success" style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
          <img src="/Check.png" alt="Check" className="check-icon" style={{width: 16, height: 16, flexShrink: 0}} />
          <p style={{margin: 0}}>
            La vérification protège notre communauté et renforce la confiance
            entre les membres
          </p>
        </div>

        <section className="verify-section compact">
          <h3><strong>Pourquoi vérifier votre identité ?</strong></h3>
          <ul className="verify-list">
            <li>
              <span className="bullet purple">●</span>
              Créer un environnement sûr
            </li>
            <li>
              <span className="bullet purple">●</span>
              Réduire les faux profils
            </li>
            <li>
              <span className="bullet purple">●</span>
              Renforcer la confiance
            </li>
          </ul>
        </section>

        <section className="verify-section compact">
          <h3>Télécharger votre pièce d'identité</h3>
          <label className="upload-box">
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
              <img src="/Share.png" alt="Upload" style={{width: 24, height: 24, objectFit: 'contain'}} />
            </div>
            <p className="upload-text">
              {selectedFile
                ? selectedFile.name
                : "Cliquez pour télécharger"}
            </p>
          </label>
        </section>

        <section className="verify-section compact">
          <h3>Type de document</h3>
          <div className="document-types">
            <label className={`doc-type ${documentType === "national-id" ? "active" : ""}`}>
              <input
                type="radio"
                name="docType"
                value="national-id"
                checked={documentType === "national-id"}
                onChange={(e) => setDocumentType(e.target.value)}
              />
              <span className="radio-icon">●</span>
              <span>Carte d'identité</span>
            </label>
            <label className={`doc-type ${documentType === "passport" ? "active" : ""}`}>
              <input
                type="radio"
                name="docType"
                value="passport"
                checked={documentType === "passport"}
                onChange={(e) => setDocumentType(e.target.value)}
              />
              <span className="radio-icon">●</span>
              <span>Passeport</span>
            </label>
            <label className={`doc-type ${documentType === "driver-license" ? "active" : ""}`}>
              <input
                type="radio"
                name="docType"
                value="driver-license"
                checked={documentType === "driver-license"}
                onChange={(e) => setDocumentType(e.target.value)}
              />
              <span className="radio-icon">●</span>
              <span>Permis de conduire</span>
            </label>
          </div>
        </section>

        <div className="info-card security compact" style={{display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px'}}>
          <img src="/endtoend.png" alt="Sécurité" className="lock-icon" style={{width: 325, height: 75, flexShrink: 0}} />
        </div>

        <div className="verify-actions">
          <motion.button
            className="btn btn-gradient full"
            whileTap={{ scale: 0.96 }}
            onClick={handleVerify}
          >
            Vérifier mon identité
          </motion.button>

          <motion.button
            className="btn btn-login"
            whileTap={{ scale: 0.96 }}
            onClick={onSkip}
          >
            Je vérifierai plus tard
          </motion.button>
        </div>
      </div>

      <footer className="footer">©2026 - Cupidly</footer>
    </>
  );
}

export default VerifyIdentityScreen;
