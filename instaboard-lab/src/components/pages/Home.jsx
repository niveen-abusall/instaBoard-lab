import React from 'react'
import image from '../../images/instaboard-img.jpg'
import './Home.css'

export default function Home() {
  return (
    <div className="home-container">
      <h1> 
        Welcome to InstaBoard! 
        <br />
        <br />
        🧩 CONNECT · ↗️ SHARE · 💡 DISCOVER
      </h1>
      <img src={image} alt="InstaBoard" className="home-image" />

    </div>
  )
}
