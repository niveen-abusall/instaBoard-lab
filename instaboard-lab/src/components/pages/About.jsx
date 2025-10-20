import React from 'react'
import '../styles/About.css'
import image from '../../images/about-img.png'

export default function About() {
  return (
    <div className='about-text'>

  <img src={image} alt="About InstaBoard" className="about-image" />
  <br />
<h2> 🌟 About InstaBoard </h2>
<br />
<h4>

Welcome to InstaBoard — a mini social board built using React!
This project is designed to demonstrate how to fetch and display user data from an external API, showcasing key concepts like API integration, component-based architecture, and dynamic rendering.

InstaBoard Lab brings together a collection of users with their names, emails, and locations, offering a simple yet interactive way to explore user profiles. The goal behind this project is to simulate a lightweight social platform — a place where users can connect, share, and explore.

This app was developed as part of a React learning journey, focusing on building clean, reusable components and enhancing front-end development skills.


</h4>


<div>

 
</div>

    </div>
  )
}
