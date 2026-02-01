import { useState } from "react";
import { motion } from "framer-motion";
import BottomNav from "./BottomNav";

function ProfileScreen({ profile, userPosts, activeTab, onNavigate, onUpdateProfile, likedPosts }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedJob, setEditedJob] = useState(profile?.job || "");
  const [editedLocation, setEditedLocation] = useState(profile?.location || "");

  const formatMemberSince = (isoDate) => {
    if (!isoDate) return "mai 2025";
    const date = new Date(isoDate);
    const months = ["janvier", "février", "mars", "avril", "mai", "juin", 
                    "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
    return `${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const handleSaveProfile = () => {
    onUpdateProfile({
      job: editedJob,
      location: editedLocation
    });
    setIsEditing(false);
  };

  const stats = {
    publications: userPosts?.length || 0,
    connections: profile?.connections || 0
  };

  return (
    <>
      <header className="profile-header">
        <h1 className="profile-title">Profil</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src="/cupidlyicon.png" alt="Cupidly" className="cupidly-logo-small" style={{width: 65, height: 65}} />
          <button className="edit-profile-btn" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? "✓" : "✏️"}
          </button>
        </div>
      </header>

      <div className="profile-content">
        <div className="profile-info">
          <div className="profile-avatar">
            <div className="avatar-circle">
              <span className="avatar-placeholder">👤</span>
            </div>
          </div>

          <div className="profile-name-section">
            <div className="profile-name">
              {profile?.username || "Utilisateur"}
              <span className="verified-badge">✓</span>
            </div>
            <div className="profile-username">@{profile?.username || "user"}</div>
          </div>

          <div className="profile-location">
            {isEditing ? (
              <>
                <input
                  type="text"
                  className="edit-input"
                  placeholder="Profession"
                  value={editedJob}
                  onChange={(e) => setEditedJob(e.target.value)}
                />
                <input
                  type="text"
                  className="edit-input"
                  placeholder="Ville, Pays"
                  value={editedLocation}
                  onChange={(e) => setEditedLocation(e.target.value)}
                />
                <button className="save-btn" onClick={handleSaveProfile}>
                  Enregistrer
                </button>
              </>
            ) : (
              <>
                {profile?.job && <p className="location-text">{profile.job}</p>}
                {profile?.location && <p className="location-text">{profile.location}</p>}
                {!profile?.job && !profile?.location && (
                  <p className="location-text empty">Cliquez sur ✏️ pour ajouter vos informations</p>
                )}
              </>
            )}
            <p className="member-since">Membre depuis {formatMemberSince(profile?.memberSince)}</p>
          </div>

          <div className="profile-interests-section">
            <h3 className="section-title">Centres d'intérêt</h3>
            <div className="profile-interests">
              {profile?.interests && profile.interests.length > 0 ? (
                profile.interests.map((interest, index) => (
                  <span key={index} className="interest-tag">
                    {interest}
                  </span>
                ))
              ) : (
                <p className="no-interests">Aucun centre d'intérêt sélectionné</p>
              )}
            </div>
          </div>

          <div className="profile-stats">
            <div className="stat-item">
              <div className="stat-number">{stats.publications}</div>
              <div className="stat-label">Publications</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.connections}</div>
              <div className="stat-label">Connexions</div>
            </div>
          </div>
        </div>

        <div className="profile-posts-section">
          <h2 className="posts-title">Publications</h2>
          
          {userPosts && userPosts.length > 0 ? (
            userPosts.map((post) => {
              const isLiked = likedPosts[post.id] || false;
              const displayLikes = post.likes + (isLiked ? 1 : 0);
              
              return (
                <motion.div
                  key={post.id}
                  className="profile-post-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="profile-post-content">{post.content}</p>
                  
                  {post.tags && post.tags.length > 0 && (
                    <div className="profile-post-tags">
                      {post.tags.map((tag, index) => (
                        <span key={index} className="post-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="profile-post-stats">
                    <span className="post-stat">
                      <img 
                        src={isLiked ? "/coeurfilrempli.png" : "/coeurfil.png"} 
                        alt="Like" 
                        style={{width: 16, height: 16, verticalAlign: 'middle'}} 
                      /> {displayLikes}
                    </span>
                    <span className="post-stat">
                      <img 
                        src="/messagefil.png" 
                        alt="Comment" 
                        style={{width: 16, height: 16, verticalAlign: 'middle'}} 
                      /> {post.comments}
                    </span>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <p className="no-posts">Aucune publication pour le moment</p>
          )}
        </div>
      </div>

      <BottomNav activeTab={activeTab} onNavigate={onNavigate} />
    </>
  );
}

export default ProfileScreen;
