import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../UserCard/UserCard.css';
import '../UserList/UserList.css';
import './LikedUsers.css';

export default function LikedUsers() {
  const [likedUsers, setLikedUsers] = useState([]);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('likedUsers') || '[]');
    setLikedUsers(users);
  }, []);

  const handleUnlike = (userToRemove) => {
    const updatedUsers = likedUsers.filter(
      user => user.login.uuid !== userToRemove.login.uuid
    );
    localStorage.setItem('likedUsers', JSON.stringify(updatedUsers));
    setLikedUsers(updatedUsers);
  };

  if (likedUsers.length === 0) {
    return (
      <div className="liked-users-container">
        <div className="empty-state">
          <h1>❤️ Liked Users</h1>
          <div className="empty-message">
            <p className="empty-icon">💔</p>
            <p className="empty-text">You haven't liked any users yet.</p>
            <p className="empty-subtext">Visit the Team page and start connecting!</p>
          </div>
          <Link to="/team" className="back-link">← Back to Team</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="liked-users-container">
      <div className="liked-header">
        <h1>❤️ Liked Users ({likedUsers.length})</h1>
        <Link to="/team" className="back-link">← Back to Team</Link>
      </div>
      
      <div className="user-list">
        {likedUsers.map(user => (
          <div key={user.login.uuid} className="user-card">
            <img src={user.picture.medium} alt={`${user.name.first} ${user.name.last}`} />
            <h3>👤 {user.name.first} {user.name.last}</h3>
            <h4>🗺️ Location:</h4>
            <p>{user.location.city}, {user.location.country}</p>
            <p className="email-display">{user.email}</p>
            <hr />
            <button 
              className="unlike-button"
              onClick={() => handleUnlike(user)}
            >
              💔 Unlike
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}