import React, { useState } from "react";

const allProjects = [
  { id: 1, type: "web", img: "/images/project1.jpg" },
  { id: 2, type: "mobile", img: "/images/project2.jpg" },
  { id: 3, type: "design", img: "/images/project3.jpg" },
  { id: 4, type: "web", img: "/images/project4.jpg" }
];

export default function Portfolio() {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null);
  const [index, setIndex] = useState(0);

  // filter projects
  const projects =
    filter === "all"
      ? allProjects
      : allProjects.filter((p) => p.type === filter);

  // slider functions
  const prev = () => setIndex((index - 1 + projects.length) % projects.length);
  const next = () => setIndex((index + 1) % projects.length);

  return (
    <section className="section">
      <div className="container">
        <h2>Portfolio</h2>

        {/* Filter Buttons */}
        <div className="filters">
          {["all", "web", "mobile", "design"].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFilter(cat);
                setIndex(0);
              }}
              className={filter === cat ? "active" : ""}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Slider */}
        {projects.length > 0 && (
          <div className="slider">
            <button onClick={prev} className="nav-btn">⟵</button>
            <img
              src={projects[index].img}
              alt="project"
              onClick={() => setLightbox(projects[index].img)}
            />
            <button onClick={next} className="nav-btn">⟶</button>
          </div>
        )}

        {/* Thumbnail Gallery */}
        <div className="gallery">
          {projects.map((p) => (
            <img
              key={p.id}
              src={p.img}
              alt={p.type}
              onClick={() => setLightbox(p.img)}
            />
          ))}
        </div>

        {/* Lightbox */}
        {lightbox && (
          <div className="lightbox" onClick={() => setLightbox(null)}>
            <img src={lightbox} alt="enlarged" />
          </div>
        )}
      </div>
    </section>
  );
}
