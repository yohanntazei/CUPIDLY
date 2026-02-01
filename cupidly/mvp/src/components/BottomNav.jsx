function BottomNav({ activeTab, onNavigate }) {
  return (
    <nav className="bottom-nav">
      <button 
        className={`nav-item ${activeTab === "feed" ? "active" : ""}`}
        onClick={() => onNavigate("feed")}
      >
        <span className="nav-icon">
          <img src={activeTab === "feed" ? "/coeurnavv.png" : "/coeurnavn.png"} alt="Fil" style={{width: 22, height: 22}} />
        </span>
        <span className="nav-label">Fil</span>
      </button>
      <button 
        className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
        onClick={() => onNavigate("profile")}
      >
        <span className="nav-icon">
          <img src={activeTab === "profile" ? "/usernavv.png" : "/usernavn.png"} alt="Profil" style={{width: 22, height: 22}} />
        </span>
        <span className="nav-label">Profil</span>
      </button>
      <button 
        className={`nav-item ${activeTab === "messages" ? "active" : ""}`}
        onClick={() => onNavigate("messages")}
      >
        <span className="nav-icon">
          <img src={activeTab === "messages" ? "/messagenavv.png" : "/messagenavn.png"} alt="Messages" style={{width: 22, height: 22}} />
        </span>
        <span className="nav-label">Messages</span>
      </button>
    </nav>
  );
}

export default BottomNav;
