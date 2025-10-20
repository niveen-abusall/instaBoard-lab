import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from './components/Layout';
import Home from './components/pages/Home';
import About from './components/pages/About';
import Team from "./components/Team/Team";
import TeamDetails from "./components/teamDetails/teamDetails";
import LikedUsers from "./components/pages/LikedUsers";
import NotFound from './components/pages/NotFound';

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="team" element={<Team />} />
            <Route path="team/:id" element={<TeamDetails />} />
            <Route path="liked-users" element={<LikedUsers />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
