import React from "react";
import "./MoreReasons.css";

const reasons = [
  {
    title: "Enjoy on your TV",
    desc: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    icon: "📺",
  },
  {
    title: "Download your shows to watch offline",
    desc: "Save your favourites easily and always have something to watch.",
    icon: "⬇️",
  },
  {
    title: "Watch everywhere",
    desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
    icon: "🎬",
  },
  {
    title: "Create profiles for kids",
    desc: "Send kids on adventures with their favourite characters in a space made just for them.",
    icon: "🧸",
  },
];

export default function MoreReasons() {
  return (
    <section className="reasons-section">
      <h2 className="section-title">More reasons to join</h2>
      <div className="reasons-grid">
        {reasons.map((item, index) => (
          <div className="reason-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <div className="reason-icon">{item.icon}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
