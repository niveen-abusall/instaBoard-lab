// src/components/UserCard/UserCard.jsx

import { useState, useEffect } from "react";
import "./UserCard.css";

export default function UserCard({ user }) {
  const [isLiked, setIsLiked] = useState(false);
  const [showEmail, setShowEmail] = useState(false);

  useEffect(() => {
    const likedUsers = JSON.parse(localStorage.getItem('likedUsers') || '[]');
    setIsLiked(likedUsers.some(likedUser => likedUser.login.uuid === user.login.uuid));
  }, [user.login.uuid]);

  const handleLike = (e) => {
    e.preventDefault(); // Prevent navigation when clicking the like button
    const likedUsers = JSON.parse(localStorage.getItem('likedUsers') || '[]');
    
    if (!isLiked) {
      localStorage.setItem('likedUsers', JSON.stringify([...likedUsers, user]));
      setIsLiked(true);
    }
  };

  const toggleEmailVisibility = (e) => {
    e.preventDefault(); // Prevent navigation when clicking the email button
    setShowEmail(prevShowEmail => !prevShowEmail); 
  };

  return (
    <div className="user-card">
      <img src={user.picture.medium} alt={`${user.name.first} ${user.name.last}`} />
      <h3> {user.name.first} {user.name.last}</h3>

      <h4>🗺️ Location:</h4>
      <p>{user.location.city}, {user.location.country}</p>

      <button className="Show-Email" onClick={toggleEmailVisibility}>
        📧 {showEmail ? 'Hide Email' : 'Show Email'} 
      </button>
      
      {showEmail && <p className="email-display">{user.email}</p>} 

      <hr/> 

      <button 
        className={`like-button ${isLiked ? 'liked' : ''}`} 
        onClick={handleLike}
        title={isLiked ? 'Already liked!' : 'Like this user'}
      >
        {isLiked ? '❤️ Liked' : '🤍 Like'}
      </button>
    </div>
  );
}
