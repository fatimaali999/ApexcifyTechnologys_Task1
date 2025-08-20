import React from "react";

export default function Services() {
  return (
    <section className="section">
      <div className="container">
        <h2>Services</h2>
        <ul className="cards">
          <li className="card"><h3>UI/UX</h3><p>Wireframes, design systems, and prototypes.</p></li>
          <li className="card"><h3>Web Apps</h3><p>React, APIs, dashboards, and admin panels.</p></li>
          <li className="card"><h3>Mobile</h3><p>Hybrid apps and responsive PWAs.</p></li>
        </ul>
      </div>
    </section>
  );
}
