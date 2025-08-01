import React, { useEffect } from "react";
import './Project.css';

const categories = ["All", "UI/UX", "Web Design", "App Design", "Graphic Design"];

const webDesignProjects = [
  {
    title: "AirCalling Landing Page Design",
    category: "Web Design",
    image: "Group 24.png",
  },
  {
    title: "Business Landing Page Design",
    category: "Web Design",
    image: "Group 27 (1).png",
  },
  {
    title: "Ecom Web Page Design",
    category: "Web Design",
    image: "Group 26 (1).png",
  },
];

const Projects = () => {
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (prefersDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, []);

  return (
    <section id="Projects" className="projects-section">
      <div className="container text-center">
        <h2 className="section-title">My Projects</h2>
        <p className="section-description">
          Lorem ipsum dolor sit amet consectetur. Mollis erat duis aliquam mauris est risus lectus.
          Phasellus consequat urna tellus
        </p>

        <div className="category-buttons">
          {categories.map((category) => (
            <a
              href="#Home"
              key={category}
              className={`category-btn ${category === "Web Design" ? "active" : ""}`}
            >
              {category}
            </a>
          ))}
        </div>

        <div className="row justify-content-center g-4">
          {webDesignProjects.map((project, index) => (
            <div className="col-lg-3 col-md-4 col-sm-6 d-flex" key={index}>
              <div className="card project-card w-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="card-img-top"
                />
                <div className="card-body text-start">
                  <small className="text-warning d-block mb-1">{project.category}</small>
                  <h5 className="fw-semibold">{project.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
