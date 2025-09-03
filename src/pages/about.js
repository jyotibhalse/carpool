import React from "react";
import './about.css';
export default function About(){
    return(
        <><div className="abc">
           <br/>
        <div className="banner">
            
        <h2>Connecting People, Saving Rides, Building Communities.</h2>
        <p>
          RideHive makes carpooling and bike-sharing simple, affordable, and eco-friendly.
        </p>
      </div>

      <section className="content">
        <div className="boxstory">
          <h3>Our Story</h3>
          <ul>
            <li>RideHive began with a simple idea: why ride alone when we can ride together?</li>
            <li>
              We’re here to make daily travel cheaper, greener, and friendlier — connecting people
              through shared car and bike rides.
            </li>
            <li>
              Every trip with us means less traffic, less cost, and more connections. 🌍💚
            </li>
          </ul>
        </div>

        <div className="row">
          <div className="boxvision">
            <h3>Our Vision</h3>
            <p>
              “To create a world where every ride is shared, every journey is affordable, and every
              road leads to a greener tomorrow.” 🌱🚴✨
            </p>
          </div>

          <div className="boxmission">
            <h3>Our Mission</h3>
            <p>
              “We connect riders and drivers through a safe, affordable, and eco-friendly platform
              — reducing traffic, saving costs, and building a smarter travel community.” 🚗💙🌍
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="boxvalues">
          <h3>Our Values</h3>
          <ul>
            <li>
              <b>Affordable & Eco-Friendly:</b> Share rides, save money, and reduce your carbon
              footprint.
            </li>
            <li>
              <b>Safe & Reliable:</b> Trusted drivers and verified riders for a secure journey.
            </li>
            <li>
              <b>Flexible Options:</b> Carpool, bike-share, or on-demand rides to suit your
              schedule.
            </li>
            <li>
              <b>Community & Convenience:</b> Meet like-minded travelers and track your ride in real
              time.
            </li>
          </ul>
        </div>
      </section><br/>
      </div>
        </>
    );
}