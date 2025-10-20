import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './teamDetails.css';

export default function TeamDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state?.user;

  if (!user) {
    return <div>No user data available</div>;
  }

  return (
    <div className="team-details">
      <button className="back-button" onClick={() => navigate('/team')}>
        ← Back to Team
      </button>
      
      <div className="profile-container">
        <img 
          src={user.picture.large} 
          alt={`${user.name.first} ${user.name.last}`}
          className="profile-picture"
        />
        
        <div className="user-info">
          <h2>{user.name.title}. {user.name.first} {user.name.last}</h2>
          
          <section className="info-section">
            <h3>📧 Contact Information</h3>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Cell: {user.cell}</p>
          </section>

          <section className="info-section">
            <h3>🏠 Address</h3>
            <p>{user.location.street.number} {user.location.street.name}</p>
            <p>{user.location.city}, {user.location.state}</p>
            <p>{user.location.country}, {user.location.postcode}</p>
          </section>

          <section className="info-section">
            <h3>👤 Personal Information</h3>
            <p>Date of Birth: {new Date(user.dob.date).toLocaleDateString()}</p>
            <p>Age: {user.dob.age}</p>
            <p>Gender: {user.gender}</p>
            <p>Nationality: {user.nat}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
