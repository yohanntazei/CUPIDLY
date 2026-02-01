import { motion } from "framer-motion";

function PostCard({ post, isLiked, onLike, onComment, onMatch }) {
  const likeCount = post.likes + (isLiked ? 1 : 0);

  const handleLike = () => {
    onLike(post.id);
  };

  return (
    <motion.div
      className="post-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="post-header">
        <div className="post-author-info">
          <div 
            className="author-name"
            onClick={() => post.author.toLowerCase().includes('idriss') && onMatch && onMatch(post.id, 'profile')}
            style={{ cursor: post.author.toLowerCase().includes('idriss') ? 'pointer' : 'default' }}
          >
            {post.author}
            {post.verified && <span className="verified-badge">✓</span>}
          </div>
          <div className="author-meta">
            <span className="username">{post.username}</span>
            <span className="post-time">· {post.time}</span>
          </div>
        </div>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
      </div>

      {post.tags && post.tags.length > 0 && (
        <div className="post-tags">
          {post.tags.map((tag, index) => (
            <span key={index} className="post-tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="post-actions">
        <div className="post-stats">
          <button
            className={`stat-button ${isLiked ? "liked" : ""}`}
            onClick={handleLike}
          >
            <img src={isLiked ? "/coeurfilrempli.png" : "/coeurfil.png"} alt="Like" style={{width: 16, height: 16}} /> {likeCount}
          </button>
          <button className="stat-button" onClick={() => onComment(post.id)}>
            <img src="/messagefil.png" alt="Comment" style={{width: 16, height: 16}} /> {post.comments}
          </button>
        </div>
        <button className="match-button" onClick={() => onMatch(post.id)}>
          <img src="/matchez.png" alt="Match" style={{width: 92, height: 32}} />
        </button>
      </div>
    </motion.div>
  );
}

export default PostCard;
