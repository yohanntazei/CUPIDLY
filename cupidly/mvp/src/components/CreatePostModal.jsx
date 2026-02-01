import { useState } from "react";
import { motion } from "framer-motion";

function CreatePostModal({ onClose, onCreatePost, username }) {
  const [content, setContent] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [customTag, setCustomTag] = useState("");
  const [image, setImage] = useState(null);

  const suggestedTags = [
    "#lecture", "#philosophie", "#question", "#reflexion",
    "#musique", "#jazz", "#culture", "#nature", "#randonnee",
    "#bienetre", "#cuisine", "#gastronomie", "#photographie",
    "#art", "#inspiration", "#sorties", "#bordeaux"
  ];

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const addCustomTag = () => {
    if (customTag && !customTag.startsWith("#")) {
      const tag = "#" + customTag;
      if (!selectedTags.includes(tag)) {
        setSelectedTags([...selectedTags, tag]);
      }
      setCustomTag("");
    } else if (customTag.startsWith("#") && !selectedTags.includes(customTag)) {
      setSelectedTags([...selectedTags, customTag]);
      setCustomTag("");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
    }
  };

  const handleSubmit = () => {
    if (content.trim()) {
      onCreatePost({
        content: content.trim(),
        tags: selectedTags,
        image: image
      });
      onClose();
    }
  };

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Nouvelle publication</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="post-author-preview">
            <span className="author-name">{username}</span>
          </div>

          <textarea
            className="post-textarea"
            placeholder="Partagez vos idées..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
          />

          <div className="image-upload-section">
            <label className="image-upload-button">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: "none" }}
              />
              📷 {image ? image.name : "Ajouter une image (optionnel)"}
            </label>
          </div>

          <div className="tags-section">
            <h3>Tags suggérés</h3>
            <div className="suggested-tags">
              {suggestedTags.map((tag) => (
                <button
                  key={tag}
                  className={`tag-button ${selectedTags.includes(tag) ? "selected" : ""}`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="custom-tag-input">
              <input
                type="text"
                placeholder="Ajouter un tag personnalisé"
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addCustomTag()}
              />
              <button onClick={addCustomTag}>+</button>
            </div>

            {selectedTags.length > 0 && (
              <div className="selected-tags-preview">
                <p>Tags sélectionnés:</p>
                <div className="selected-tags">
                  {selectedTags.map((tag) => (
                    <span key={tag} className="selected-tag">
                      {tag}
                      <button onClick={() => toggleTag(tag)}>✕</button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Annuler
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={!content.trim()}
          >
            Publier
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default CreatePostModal;
