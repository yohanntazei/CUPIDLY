import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PostCard from "./PostCard";
import BottomNav from "./BottomNav";
import CreatePostModal from "./CreatePostModal";
import { mockPosts } from "../data/mockPosts";

function FeedScreen({ profile, userPosts, activeTab, onNavigate, onCreatePost, likedPosts, onLikePost, onMatch }) {
  const [mockPostsList] = useState(mockPosts);
  const [showCreatePost, setShowCreatePost] = useState(false);

  const allPosts = [...userPosts, ...mockPostsList].sort((a, b) => {
    if (a.time === "maintenant") return -1;
    if (b.time === "maintenant") return 1;
    return 0;
  });

  const handleComment = (postId) => {
    console.log("Comment on post:", postId);
  };

  const handleMatchClick = (postId) => {
    const post = allPosts.find(p => p.id === postId);
    if (post) {
      onMatch(post);
    }
  };

  return (
    <>
      <header className="feed-header">
        <div className="feed-header-content">
          <h1 className="feed-title">Fil d'actualité</h1>
          <img src="/cupidlyicon.png" alt="Cupidly" className="cupidly-logo-small" style={{width: 65, height: 65}} />
        </div>
      </header>

      <div className="feed-content">
        {allPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            isLiked={likedPosts[post.id] || false}
            onLike={onLikePost}
            onComment={handleComment}
            onMatch={handleMatchClick}
          />
        ))}
      </div>

      <button className="create-post-fab" onClick={() => setShowCreatePost(true)}>
        +
      </button>

      <BottomNav activeTab={activeTab} onNavigate={onNavigate} />

      <AnimatePresence>
        {showCreatePost && (
          <CreatePostModal
            onClose={() => setShowCreatePost(false)}
            onCreatePost={onCreatePost}
            username={profile?.username || "Utilisateur"}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default FeedScreen;
