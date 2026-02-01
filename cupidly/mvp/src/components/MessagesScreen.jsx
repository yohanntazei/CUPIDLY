import { useState } from "react";
import BottomNav from "./BottomNav";

function MessagesScreen({ 
  profile, 
  activeTab, 
  onNavigate, 
  conversations, 
  activeConversation, 
  onSelectConversation,
  onSendMessage,
  onBackToConversations
}) {
  const [messageText, setMessageText] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const currentConversation = conversations.find(c => c.id === activeConversation);

  const handleSend = () => {
    if (!messageText.trim() && !imageFile) return;

    onSendMessage(activeConversation, {
      text: messageText,
      image: imageFile
    });

    setMessageText("");
    setImageFile(null);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  if (activeConversation && currentConversation) {
    return (
      <>
        <header className="conversation-header">
          <button className="back-arrow" onClick={onBackToConversations}>
            ←
          </button>
          <div className="conversation-user-info">
            <div className="conversation-user-name">
              {currentConversation.userId}
              {currentConversation.verified && <span className="verified-badge">✓</span>}
            </div>
            <div className="conversation-status">En ligne</div>
          </div>
        </header>

        <div className="conversation-content">
          <div className="conversation-starter">
            <p className="starter-text">Conversation a démarré depuis cette publication :</p>
            <div className="starter-post">
              <div className="starter-post-author">
                <strong>{currentConversation.userId}</strong> {currentConversation.username}
              </div>
              <p className="starter-post-content">{currentConversation.post.content}</p>
              {currentConversation.post.tags && currentConversation.post.tags.length > 0 && (
                <div className="starter-post-tags">
                  {currentConversation.post.tags.map((tag, index) => (
                    <span key={index} className="post-tag">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="messages-list">
            {currentConversation.messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.sender === "me" ? "message-sent" : "message-received"}`}>
                <div className="message-bubble">
                  {msg.text && <p className="message-text">{msg.text}</p>}
                  {msg.image && <img src={msg.image} alt="Message" className="message-image" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="message-input-container">
          <input
            type="file"
            id="message-image-upload"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleImageSelect}
          />
          <label htmlFor="message-image-upload" className="image-upload-btn">
            📷
          </label>
          <input
            type="text"
            className="message-input"
            placeholder="Écrivez du texte..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
          />
          {(messageText || imageFile) && (
            <button className="send-btn" onClick={handleSend}>
              ➤
            </button>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <header className="feed-header">
        <div className="feed-header-content">
          <h1 className="feed-title">Messages</h1>
          <img src="/cupidlyicon.png" alt="Cupidly" className="cupidly-logo-small" style={{width: 65, height: 65}} />
        </div>
      </header>

      <div className="feed-content">
        {conversations.length > 0 ? (
          <div className="conversations-list">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className="conversation-item"
                onClick={() => onSelectConversation(conv.id)}
              >
                <div className="conversation-avatar">👤</div>
                <div className="conversation-info">
                  <div className="conversation-name">
                    {conv.userId}
                    {conv.verified && <span className="verified-badge">✓</span>}
                  </div>
                  <div className="conversation-preview">
                    {conv.messages.length > 0
                      ? conv.messages[conv.messages.length - 1].text || "Image"
                      : "Nouvelle conversation"}
                  </div>
                </div>
                <div className="conversation-time">
                  {conv.messages.length > 0 ? "maintenant" : "nouveau"}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="messages-placeholder">
            <img src="/messagefil.png" alt="Messages" className="placeholder-icon" style={{width: 50, height: 50}} />
            <h2>Messages</h2>
            <p className="placeholder-subtitle">
              Commencez à matcher avec d'autres utilisateurs pour démarrer une conversation !
            </p>
          </div>
        )}
      </div>

      <BottomNav activeTab={activeTab} onNavigate={onNavigate} />
    </>
  );
}

export default MessagesScreen;
