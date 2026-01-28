import { useEffect, useState } from "react";

export default function PostsList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("/api/posts")
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error("Erreur API :", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Posts Cupidly</h2>

      {posts.length === 0 && <p>Aucun post pour le moment.</p>}

      {posts.map(post => (
        <div
          key={post.id}
          style={{
            background: "#fff",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          <h4>{post.author}</h4>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}
