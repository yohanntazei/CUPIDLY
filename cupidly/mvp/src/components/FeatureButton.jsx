import { motion } from "framer-motion";

function FeatureButton({ icon, label }) {
  return (
    <motion.div
      className="feature-btn"
      whileHover={{ y: -2, boxShadow: "0 6px 14px rgba(0,0,0,0.08)" }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="feature-icon">{icon}</span>
      <span className="feature-label">{label}</span>
    </motion.div>
  );
}

export default FeatureButton;
