import React from 'react';
import { useState, useEffect } from 'react';
import './App.css';
import UserList from './components/UserList/UserList';
import logo from './Logo.png'
import Toggle from './components/lightDark-mode/Toggle';


  

export default function App() {


  return (

    <div >

<img src={logo} alt="Logo"  className='Logo' style={{ width: '300px', height: 'auto' }}/>
 <div className='t-button'>  <Toggle /> </div>
      <h1> 🧩CONNECT. ↗️SHARE. 💡DISCOVER  </h1>
      <UserList />
   
    
    
    </div>


  
  );
}
