import React, { useState } from "react";
import "./FooterSection.css";
const FooterSection = () => {
  const [email, setEmail] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Email Entered: " + email);
  };
  return (
    <section className="footer-section">
      <div className="cta-container">
        <p className="cta-text">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <form className="cta-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter the Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}/>
          <button type="submit">
            Get Started <span>›</span>
          </button>
        </form>
      </div>
      <footer className="footer">
        <p className="contact">Questions? Call 000-800-919-1743</p>
        <div className="footer-links">
          <ul>
            <li>FAQ</li>
            <li>Investor Relations</li>
            <li>Privacy</li>
            <li>Speed Test</li>
          </ul>
          <ul>
            <li>Help Centre</li>
            <li>Jobs</li>
            <li>Cookie Preferences</li>
            <li>Legal Notices</li>
          </ul>
          <ul>
            <li>Account</li>
            <li>Ways to Watch</li>
            <li>Corporate Information</li>
            <li>Only on Netflix</li>
          </ul>
          <ul>
            <li>Media Centre</li>
            <li>Terms of Use</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <select className="language">
          <option>English</option>
          <option>Hindi</option>
        </select>
        <p className="country">Netflix India</p>
      </footer>
    </section>
  );
};

export default FooterSection;