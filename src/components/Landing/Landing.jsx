import { useState } from "react";
import "./Landing.css";

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="landing">
      <div className="navbar">
        <img
          className="logo"
          src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
          alt="Netflix"
        />

        <div className="nav-right">
          <select>
            <option>English</option>
            <option>हिन्दी</option>
          </select>

          <button className="signin-btn">Sign In</button>
          <div
            className="hamburger"
            onClick={() => setMenuOpen(true)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
      <div className={`overlay ${menuOpen ? "show" : ""}`}>
        <div className="menu-panel">
          <span className="close" onClick={() => setMenuOpen(false)}>
            ✕
          </span>

          <ul>
            <li>Home</li>
            <li>Trending Now</li>
            <li>More Reasons to join</li>
            <li>FAQ</li>
            <li>Help</li>
          </ul>
        </div>
      </div>
      <div className="hero">
        <h1>Unlimited movies, TV shows and more</h1>
        <h2>Starts at ₹149. Cancel anytime.</h2>
        <p>
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="email-box">
          <input type="email" placeholder="Enter the Email Address" />
          <button>Get Started</button>
        </div>
      </div>
    </div>
  );
}


