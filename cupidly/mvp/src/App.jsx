import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WelcomeScreen from "./components/WelcomeScreen";
import CreateProfileScreen from "./components/CreateProfileScreen";
import VerifyIdentityScreen from "./components/VerifyIdentityScreen";
import FeedScreen from "./components/FeedScreen";
import ProfileScreen from "./components/ProfileScreen";
import MessagesScreen from "./components/MessagesScreen";
import "./index.css";

const SCREEN = {
  WELCOME: "WELCOME",
  CREATE_PROFILE: "CREATE_PROFILE",
  VERIFY_IDENTITY: "VERIFY_IDENTITY",
  FEED: "FEED",
  PROFILE: "PROFILE",
  MESSAGES: "MESSAGES",
};

function App() {
  const [screen, setScreen] = useState(SCREEN.WELCOME);
  const [profile, setProfile] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [activeNavTab, setActiveNavTab] = useState("feed");
  const [likedPosts, setLikedPosts] = useState({});
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);

  const goToCreateProfile = () => setScreen(SCREEN.CREATE_PROFILE);
  const goToVerifyIdentity = (data) => {
    const profileWithTimestamp = {
      ...data,
      memberSince: new Date().toISOString(),
      location: "",
      job: "",
      connections: 0
    };
    setProfile(profileWithTimestamp);
    
    if (data.firstPost && data.firstPost.trim()) {
      const firstPost = {
        id: Date.now(),
        author: data.username,
        username: `@${data.username}`,
        verified: true,
        time: "maintenant",
        content: data.firstPost,
        tags: [],
        likes: 0,
        comments: 0
      };
      setUserPosts([firstPost]);
    }
    
    setScreen(SCREEN.VERIFY_IDENTITY);
  };
  const goToFeed = (verificationData) => {
    if (verificationData) {
      setProfile((prev) => ({ ...prev, ...verificationData }));
    }
    setScreen(SCREEN.FEED);
    setActiveNavTab("feed");
  };

  const goBackHome = () => setScreen(SCREEN.WELCOME);
  const goBackToProfile = () => setScreen(SCREEN.CREATE_PROFILE);
  
  const handleNavigation = (tab) => {
    setActiveNavTab(tab);
    if (tab === "feed") {
      setScreen(SCREEN.FEED);
    } else if (tab === "profile") {
      setScreen(SCREEN.PROFILE);
    } else if (tab === "messages") {
      setScreen(SCREEN.MESSAGES);
    }
  };

  const handleCreatePost = (postData) => {
    const newPost = {
      id: Date.now(),
      author: profile.username,
      username: `@${profile.username}`,
      verified: true,
      time: "maintenant",
      content: postData.content,
      tags: postData.tags,
      likes: 0,
      comments: 0,
      image: postData.image
    };
    setUserPosts([newPost, ...userPosts]);
  };

  const handleUpdateProfile = (updatedData) => {
    setProfile((prev) => ({ ...prev, ...updatedData }));
  };

  const handleLikePost = (postId) => {
    setLikedPosts((prev) => {
      const newLikedPosts = { ...prev };
      if (newLikedPosts[postId]) {
        delete newLikedPosts[postId];
      } else {
        newLikedPosts[postId] = true;
      }
      return newLikedPosts;
    });
  };

  const handleMatch = (post) => {
    const existingConversation = conversations.find(
      (conv) => conv.userId === post.author
    );

    if (existingConversation) {
      setActiveConversation(existingConversation.id);
      setScreen(SCREEN.MESSAGES);
      setActiveNavTab("messages");
      return;
    }

    const newConversation = {
      id: Date.now(),
      userId: post.author,
      username: post.username,
      verified: post.verified,
      post: {
        content: post.content,
        tags: post.tags
      },
      messages: [],
      startedAt: new Date().toISOString()
    };

    setConversations([newConversation, ...conversations]);
    setActiveConversation(newConversation.id);
    setScreen(SCREEN.MESSAGES);
    setActiveNavTab("messages");
  };

  const handleSendMessage = (conversationId, message) => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: [
                ...conv.messages,
                {
                  id: Date.now(),
                  text: message.text,
                  image: message.image,
                  sender: "me",
                  timestamp: new Date().toISOString()
                }
              ]
            }
          : conv
      )
    );
  };

  const handleBackToConversations = () => {
    setActiveConversation(null);
  };

  return (
    <div className="app-root">
      <div className="phone-frame">
        <AnimatePresence initial={false} mode="wait">
          {screen === SCREEN.WELCOME && (
            <motion.div
              key="welcome"
              className="screen"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <WelcomeScreen
                onStart={goToCreateProfile}
                onAlreadyHaveAccount={goToFeed}
                profile={profile}
              />
            </motion.div>
          )}

          {screen === SCREEN.CREATE_PROFILE && (
            <motion.div
              key="create-profile"
              className="screen"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <CreateProfileScreen
                onBack={goBackHome}
                onComplete={goToVerifyIdentity}
              />
            </motion.div>
          )}

          {screen === SCREEN.VERIFY_IDENTITY && (
            <motion.div
              key="verify-identity"
              className="screen"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <VerifyIdentityScreen
                onBack={goBackToProfile}
                onComplete={goToFeed}
                onSkip={() => goToFeed(null)}
              />
            </motion.div>
          )}

          {screen === SCREEN.FEED && (
            <motion.div
              key="feed"
              className="screen"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <FeedScreen 
                profile={profile}
                userPosts={userPosts}
                activeTab={activeNavTab}
                onNavigate={handleNavigation}
                onCreatePost={handleCreatePost}
                likedPosts={likedPosts}
                onLikePost={handleLikePost}
                onMatch={handleMatch}
              />
            </motion.div>
          )}

          {screen === SCREEN.PROFILE && (
            <motion.div
              key="profile"
              className="screen"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <ProfileScreen 
                profile={profile}
                userPosts={userPosts}
                activeTab={activeNavTab}
                onNavigate={handleNavigation}
                onUpdateProfile={handleUpdateProfile}
                likedPosts={likedPosts}
              />
            </motion.div>
          )}

          {screen === SCREEN.MESSAGES && (
            <motion.div
              key="messages"
              className="screen"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <MessagesScreen 
                profile={profile}
                activeTab={activeNavTab}
                onNavigate={handleNavigation}
                conversations={conversations}
                activeConversation={activeConversation}
                onSelectConversation={setActiveConversation}
                onSendMessage={handleSendMessage}
                onBackToConversations={handleBackToConversations}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;