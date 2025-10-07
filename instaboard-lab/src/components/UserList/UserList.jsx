
// src/components/UserList/UserList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "../UserCard/UserCard";
import "./UserList.css";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://randomuser.me/api/?results=12");
      setUsers(res.data.results);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    `${user.name.first} ${user.name.last}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading users...</p>
    </div>
  );

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
    
        {/* 🔍 Search Bar */}
      <div className="search-container">
        <input
          type="text"
          className="search-bar"
          placeholder="🔍Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Reload Button */}
      <div className="reload-container">
        <button className="reload-btn" onClick={fetchUsers}>
          🔃 Reload Users
        </button> 
      </div>

      {/* User Grid */}
      <div className="user-list">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserCard key={user.login.uuid} user={user} />
          ))
        ) : (
          <p className="no-results">No users found.</p>
        )}
      </div>
    </div>
  );
}

