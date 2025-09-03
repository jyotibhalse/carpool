import React from "react";
import './home.css';
import c1 from './c1.png'
import c2 from './c2.png'
import b1 from './b1.png'
import b2 from './b2.png'
import ab from './ab.png'

export default function Home(){
    return(
        <>
        <div className="image">
 <img src={ab} alt="Friends"  width={600}/>
        </div>
        
        <div className="work">
        <h1>HOW IT WORKS:</h1>
       
        <div className="works">
  <h3>👤 Step 1: Signup</h3>
  <p>Create your account in just 2 minutes with email or phone.</p>
  <div className="arrow">↓</div>
</div>

<div className="works">
  <h3>📍 Step 2: Search or Post Ride</h3>
  <p>Find rides that match your route or offer your own ride.</p>
  <div className="arrow">↓</div>
</div>

<div className="works">
  <h3>🚗 Step 3: Confirm & Travel</h3>
  <p>Connect with riders or drivers and enjoy the journey together.</p>
  <div className="arrow">↓</div>
</div>

<div className="works">
  <h3>⭐ Step 4: Pay & Rate</h3>
  <p>Split the cost easily and leave a review to build trust.</p>
</div>
</div>
        
        <div className="container">
        <div className="images">
        <img src={c1} alt="Carpool" />
        <img src={b1} alt="Bike" />
        
      </div>

     
      <h2 className="tagline">
        "ride together <span>save money"</span>
      </h2>

      
      <h1 className="main-text">
        Choose a ride - Car or Bike - and save money.
      </h1>


      <div className="testimonials">
        <h1>WHAT OUR RIDERS SAY 🚗💬</h1>
        <div className="card">
  <h3>“I save ₹2,000 every month using RideHive!”</h3>
  <span>Anjali, Student 🎓</span>
  <span><b>ratings: </b>⭐⭐⭐⭐⭐</span>
</div>
<div className="card">
  <h3>“Carpooling made my commute stress-free.”</h3>
  <span> Rahul, IT Professional 💻</span>
  <span><b>ratings: </b>⭐⭐⭐⭐⭐</span>
</div>
<div className="card">
  <h3>"Carpooling made me meet amazingfriends while sharing rides!”</h3>
  <span>Vaishalili, Student 🎓</span>
  <span><b>ratings: </b>⭐⭐⭐⭐⭐</span>
</div>
<div className="card">
  <h3>“I met amazing colleagues while sharing rides!”</h3>
  <span>Priya, Designer 🎨</span>
  <span><b>ratings: </b>⭐⭐⭐⭐⭐</span>
</div>
      </div>

<div className="stats">
  <h1>OUR IMPACT 🌍</h1>
  <div className="stat">
    <h2> 🚗 5,000+</h2>
    <h5>Rides Shared</h5>
    <p>Thousands of safe & affordable trips completed.</p>
  </div>
  <div className="stat">
    <h2>🌍 1,200 kg</h2>
    <h5>CO₂ Saved</h5>
    <p>Together we reduced traffic and pollution.</p>
  </div>
   <div className="stat">
    <h2>💸 ₹10,00,000+</h2>
    <h5>Saved</h5>
    <p>Real savings from shared rides across the community.</p>
  </div>
</div>
      {/* Buttons */}
      <div className="buttons">
        <a href="/login" className="btn"><img src={c2} alt="Carpool"  /> FIND A RIDE</a>
        <a href="/login" className="btn"><img src={b2} alt="Carpool"  /> OFFER A RIDE</a>
      </div>
      <br/><br/><br/><br/><br/>
      </div>
        </>
    );
}