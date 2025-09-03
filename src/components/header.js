import React from "react";
import { useLocation } from "react-router-dom";
import './header.css';
import img from './logo.png';
export default function Header(){
     const location = useLocation(); 
    return(
        
        <>
        <div class="logo">
      <img src={img} alt="Logo" width="100px"/>
    </div>
    <nav>
      <ul>
        <li><a href="/" className={location.pathname === "/home" ? "active" : ""}>Home</a></li>
        <li><a href="/about"className={location.pathname === "/about" ? "active" : ""}>About</a></li>
        <li><a href="/signup"className={location.pathname === "/signup" ? "active" : ""}>Signup</a></li>
        <li><a href="/login" className={location.pathname === "/login" ? "active" : ""}>Login</a></li>
        <li><a href="/accounts" className={location.pathname === "/accounts" ? "active" : ""}>Accounts</a></li>
      </ul>
      <br></br>
    </nav>
  
        </>
    );
}