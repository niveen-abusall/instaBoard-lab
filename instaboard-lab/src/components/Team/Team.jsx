import React from "react";
import { Link } from "react-router-dom";
import UserList from "../UserList/UserList";
import "./Team.css";

export default function Team() {
  return (
    <div className="team-container">
      <div className="team-header">
        <h1>Team Members</h1>
        <Link to="/liked-users" className="liked-users-link">
          ❤️ View Liked Users
        </Link>
      </div>
      <UserList />
    </div>
  );
}
