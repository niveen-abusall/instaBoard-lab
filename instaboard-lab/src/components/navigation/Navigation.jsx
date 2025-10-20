import React from "react";
import { NavLink } from "react-router-dom";
import Logo from '../Logo.png';
import './Navigation.css';



export default function Navigation() {
  return (
    <nav className="nav-bar">
      <h2 className="logo"> <img src={Logo} alt="Logo"  style={{ width: '130px', height: 'auto' }}/></h2>
      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          About
        </NavLink>
        <NavLink
          to="/team"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Team
        </NavLink>

        <NavLink to="team/:id"
        className={({ isActive }) => (isActive ? "active-link" : "")}> 
        </NavLink>
</div>
    </nav>
    
  );
}
