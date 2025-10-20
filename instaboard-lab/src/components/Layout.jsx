import React from "react";
import { Outlet } from "react-router-dom";
import Navigation from "./navigation/Navigation";
import Toggle from "./lightDark-mode/Toggle";
import './styles/Layout.css'

export default function Layout() {
  return (
    <div className="layout-wrapper">
      <Navigation />
      <div className='toggle-container'>
        <Toggle /> 
      </div>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>© 2025 InstaBoard - Connect, Share, Discover</p>
      </footer>
    </div>
  );
}
