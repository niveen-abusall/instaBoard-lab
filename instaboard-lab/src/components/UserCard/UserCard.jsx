// src/components/UserCard/UserCard.jsx

import { useState } from "react";
import "./UserCard.css";

  

export default function UserCard({ user }) {

    const [likes, setLikes] = useState(0);
    const handleLike = () => {
    // Increase the current like count by 1
    setLikes(prevLikes => prevLikes + 1);
  };


  const [showEmail, setShowEmail] = useState(false);

  
  const toggleEmailVisibility = () => {
    
    setShowEmail(prevShowEmail => !prevShowEmail); 
  };

  return (
    <div className="user-card">
 
      <img src={user.picture.medium} alt={`${user.name.first} ${user.name.last}`} />
      <h3>👤{user.name.first} {user.name.last}</h3>

        <h4>🗺️Location:</h4>
      <p> 
       {user.location.city}, {user.location.country}</p>

       <button className="Show-Email" onClick={toggleEmailVisibility}>

        📧{showEmail ? 'Hide Email' : 'Show Email'} 
      </button>

      
      {showEmail && <p>Email: **{user.email}**</p>} 

      <hr/> 

    <h5>💟Likes: {likes}💟</h5>
         <button onClick={handleLike}>
Like💟
      </button>
    </div>
  );
}

