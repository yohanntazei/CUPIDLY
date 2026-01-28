import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Feed() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // MVP : données statiques
    setPosts([
      {
        id: 1,
        author: "Idriss Bakayoko",
        username: "@idriss_bk",
        content:
          "Je viens de finir 'L'Étranger' de Camus et je suis bouleversée par cette réflexion sur l'absurdité de l'existence. Vous en pensez quoi ?",
        hashtags: ["#lecture", "#philosophie"],
        likes: 45,
        comments: 5,
      },
      {
        id: 2,
        author: "Lucas Dubois",
        username: "@lucas_dev",
        content:
          "Petite question du soir : Si vous pouviez voyager dans le temps, iriez-vous dans le passé ou le futur ? Et pourquoi ?",
        hashtags: ["#question", "#reflection"],
        likes: 23,
        comments: 12,
      },
      {
        id: 3,
        author: "Emma Laurent",
        username: "@emma_art",
        content:
          "Concert de jazz incroyable ce soir ! La musique live a vraiment quelque chose de magique que le streaming ne peut pas reproduire.",
        hashtags: ["#musique", "#jazz", "#culture"],
        likes: 67,
        comments: 8,
      },
    ]);
  }, []);

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#fdf2f8",
        minHeight: "100vh",
        paddingBottom: "80px",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#d63384", padding: "20px" }}>
        Fil d’actualité
      </h1>

      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "0 20px" }}>
        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              backgroundColor: "#fff",
              borderRadius: "12px",
              padding: "20px",
              marginBottom: "20px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >

            <h3 style={{ marginBottom: "5px" }}>{post.author}</h3>
            <p style={{ color: "#777", marginBottom: "10px" }}>
              {post.username}
            </p>

            <p style={{ marginBottom: "10px" }}>{post.content}</p>

            <div style={{ marginBottom: "10px" }}>
              {post.hashtags.map((tag, i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor: "#fce4ec",
                    color: "#d63384",
                    padding: "5px 10px",
                    borderRadius: "20px",
                    marginRight: "8px",
                    fontSize: "14px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ color: "#555" }}>
                ❤️ {post.likes} 💬 {post.comments}
              </span>

              <button
                onClick={() => navigate("/chat")}
                style={{
                  backgroundColor: "#d63384",
                  color: "white",
                  border: "none",
                  borderRadius: "20px",
                  padding: "8px 16px",
                  cursor: "pointer",
                }}
              >
                Matchez !
              </button>
            </div>
          </div>
        ))}
      </div>

      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "#fff",
          borderTop: "1px solid #ccc",
          display: "flex",
          justifyContent: "space-around",
          padding: "10px 0",
        }}
      >
        <button
          style={{
            background: "none",
            border: "none",
            color: "#a832a6",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Fil
        </button>

        <button
          onClick={() => navigate("/profile")}
          style={{
            background: "none",
            border: "none",
            color: "#d63384",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Profil
        </button>

        <button
          onClick={() => navigate("/chat")}
          style={{
            background: "none",
            border: "none",
            color: "#d63384",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Messages
        </button>

        <button
          style={{
            background: "none",
            border: "none",
            color: "#d63384",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
          +
        </button>
      </nav>
    </div>
  );
}