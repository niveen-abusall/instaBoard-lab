import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import UserCard from "../UserCard/UserCard";
import "./UserList.css";
import { Link } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [resultCount, setResultCount] = useState(12);

  const fetchUsers = useCallback(async (append = false) => {
    setLoading(true);
    try {
      const res = await axios.get(`https://randomuser.me/api/?results=${resultCount}`);
      setUsers(prev => append ? [...prev, ...res.data.results] : res.data.results);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [resultCount]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = users.filter((user) =>
    `${user.name.first} ${user.name.last}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  if (loading)
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading users...</p>
      </div>
    );

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
      {/* Controls Container */}
      <div className="controls-container">
        {/* Results Count Control */}
        <div className="results-control">
          <label htmlFor="resultCount">Results: </label>
          <input
            type="number"
            id="resultCount"
            min="1"
            max="100"
            value={resultCount}
            onChange={(e) => setResultCount(Number(e.target.value))}
          />
        </div>

        {/* 🔍 Search Bar */}
        <div className="search-container">
          <input
            type="text"
            className="search-bar"
            placeholder="🔍 Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Reload Button */}
        <div className="reload-container">
          <button className="reload-btn" onClick={() => fetchUsers(false)}>
            🔃 Reload Users
          </button>
        </div>
      </div>

      {/* User Grid */}
      <div className="user-list">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <Link
              to={`/team/${user.login.uuid}`}
              state={{ user }}
              key={user.login.uuid}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <UserCard user={user} />
            </Link>
          ))
        ) : (
          <p className="no-results">No users found.</p>
        )}
      </div>

      {/* Load More Button */}
      <div className="load-more-container">
        <button className="load-more-btn" onClick={() => fetchUsers(true)}>
          Load More
        </button>
      </div>
    </div>
  );
}