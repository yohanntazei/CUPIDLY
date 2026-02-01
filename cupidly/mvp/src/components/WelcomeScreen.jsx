import { motion } from "framer-motion";
import FeatureButton from "./FeatureButton";

function WelcomeScreen({ onStart, onAlreadyHaveAccount, profile }) {
  const handleAlready = () => {
    if (profile) onAlreadyHaveAccount(profile);
    else alert("Crée d'abord un profil");
  };

  return (
    <>
      <header className="logo-block">
        <div className="logo-icon"></div>
        <p className="subtitle">
          Rencontre d'abord leurs idées, ensuite leurs regards.
        </p>
      </header>

      <section className="card">
        <p>
          Découvrez des personnes à travers leurs pensées et leurs passions, pas
          seulement leur apparence.
        </p>
        <p>
          Créez des connexions authentiques basées sur ce qui compte vraiment.
        </p>
      </section>

      <section className="features">
        <FeatureButton icon={<img src="/publiez-icon.png" alt="Publiez" style={{width: 28, height: 28}} />} label="Publiez !" />
        <FeatureButton icon={<img src="/avatar.png" alt="Discutez" style={{width: 28, height: 28}} />} label="Discutez !" />
        <FeatureButton icon={<img src="/matchez-icon.png" alt="Matchez" style={{width: 28, height: 28}} />} label="Matchez !" />
        <FeatureButton icon={<img src="/securisee.png" alt="Sécurisée" style={{width: 28, height: 28}} />} label="100% sécurisée" />
      </section>

      <div className="cta-group">
        <motion.button
          className="btn btn-gradient"
          whileTap={{ scale: 0.96 }}
          whileHover={{ y: -2, boxShadow: "0 8px 18px rgba(122,0,255,0.4)" }}
          onClick={onStart}
        >
          <strong>Commencer l'aventure</strong>
        </motion.button>

        <motion.button
          className="btn btn-login"
          whileTap={{ scale: 0.96 }}
          whileHover={{ y: -2, boxShadow: "0 8px 18px rgba(133, 133, 133, 0.78)" }}
          onClick={handleAlready}
        >
          <strong>J'ai déjà un compte</strong>
        </motion.button>
      </div>

      <footer className="footer">©2026 - Cupidly</footer>
    </>
  );
}

export default WelcomeScreen;
