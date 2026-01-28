import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, input.trim()]);
    setInput("");
  };

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#fdf2f8",
      minHeight: "100vh",
      padding: "20px",
      paddingBottom: "100px",
    }}>
      <div style={{
        backgroundColor: "#fff",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}>
        <strong>Conversation démarrée depuis cette publication :</strong>
        <p style={{ marginTop: "10px" }}>
          Je viens de finir "L'Étranger" de Camus et je suis bouleversé par cette réflexion...
        </p>
        <span style={{ color: "#d63384" }}>#lecture #philosophie</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            alignSelf: "flex-end",
            backgroundColor: "#d63384",
            color: "white",
            padding: "10px 15px",
            borderRadius: "20px",
            maxWidth: "70%",
          }}>
            {msg}
          </div>
        ))}
      </div>

      <div style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        padding: "10px 20px",
        borderTop: "1px solid #ccc",
        display: "flex",
        gap: "10px",
      }}>
        <input
          type="text"
          placeholder="Écrivez un message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "20px",
            border: "1px solid #ccc",
          }}
        />
        <button onClick={handleSend} style={{
          backgroundColor: "#d63384",
          color: "white",
          border: "none",
          borderRadius: "20px",
          padding: "10px 20px",
          cursor: "pointer",
        }}>
          Envoyer
        </button>
      </div>
    </div>
  );
}