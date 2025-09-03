import React from "react";
import { Link } from "react-router-dom"; 
import './footer.css';
import img from './logo.png';
import i from './instalogo.png'
import t from './twitterlogo.png'
import l from './linkedinlogo.png'
import g from './githublogo.png'
export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">

          <div className="footer-col">
            <img src={img} alt="Logo" width="100px" />
            <p className="tagline">Travel Smarter. Together.</p>
            <img src={i} alt="Logo" width="30px" style={{ marginRight: "20px" }} />
            <img src={t} alt="Logo" width="30px" style={{ marginRight: "20px" }}/>
            <img src={l} alt="Logo" width="30px" style={{ marginRight: "20px" }} />
            <img src={g} alt="Logo" width="30px" style={{ marginRight: "20px" }}/>
          </div>

          <div className="footer-col">
            <h1>Contact</h1>
            <p>📍 Bangalore, India</p>
            <p>✉️ support@RideHive.com</p>
            <p>📞 +91 98765 43210</p>
          </div>

          <div className="footer-col">
            <h1>Quick Links</h1>
            <p><Link to="/signup" className="footer-link">Signup</Link></p>
            <p><Link to="/login" className="footer-link">Login</Link></p>
          </div>
        </div>

        <div className="footer-quote">
          <p>"A journey shared is a journey made better." 🚗💚</p>
        </div>
      </footer>
    </>
  );
}
