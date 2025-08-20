import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <h1>We build modern, responsive products.</h1>
        <p>
          Apexcify delivers clean design, solid engineering, and smooth user
          experiences for web and mobile.
        </p>
        <div className="hero-actions">
          <Link className="btn primary" to="/services">Explore Services</Link>
          <Link className="btn" to="/contact">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
