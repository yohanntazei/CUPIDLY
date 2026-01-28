import { useEffect, useState } from "react";

export default function PublicProfile() {
  const [user, setUser] = useState({
    name: "Idriss Bakayoko",
    username: "@Idriss_b",
    verified: true,
    job: "Éditeur",
    city: "Paris, France",
    joined: "Janvier 2025",
    interests: ["Littérature", "Voyages", "Art", "Philosophie", "Musique"],
    publications: 42,
    connections: 156,
    avatar: "/idriss.png",
  });

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    setPosts([
      {
        id: 1,
        content:
          "Je viens de finir 'L'Étranger' de Camus et je suis bouleversée par cette réflexion sur l'absurdité de l'existence. Quelqu'un pour en discuter ?",
        hashtags: ["#lecture", "#philosophie"],
        likes: 45,
        comments: 5,
      },
      {
        id: 2,
        content:
          "La meilleure façon de prédire l'avenir, c'est de le créer. Cette citation me motive tous les jours !",
        hashtags: ["#motivation", "#inspiration"],
        likes: 15,
        comments: 3,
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
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "20px",
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <img
            src={user.avatar}
            alt="Avatar"
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <h2 style={{ margin: "10px 0" }}>
            {user.name}{" "}
            {user.verified && (
              <span style={{ color: "#d63384", fontSize: "18px" }}>✔️</span>
            )}
          </h2>
          <p style={{ color: "#777" }}>{user.username}</p>
        </div>

        <p style={{ textAlign: "center", marginBottom: "10px" }}>
          {user.job} — {user.city}
        </p>
        <p style={{ textAlign: "center", color: "#777", marginBottom: "20px" }}>
          Membre depuis {user.joined}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            justifyContent: "center",
            marginBottom: "20px",
          }}
        >
          {user.interests.map((interest, i) => (
            <span
              key={i}
              style={{
                backgroundColor: "#fce4ec",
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

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginBottom: "20px",
            fontWeight: "bold",
          }}
        >
          <span>{user.publications} publications</span>
          <span>{user.connections} connexions</span>
        </div>
      </div>

      <div style={{ maxWidth: "600px", margin: "20px auto", padding: "0 20px" }}>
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
            <span style={{ color: "#555" }}>
              ❤️ {post.likes} 💬 {post.comments}
            </span>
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
            color: "#d63384",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Fil
        </button>

        <button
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
