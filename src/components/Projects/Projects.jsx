import React from "react";
import { motion } from "framer-motion";
import "./Projects.scss";

// Example projects array
const projects = [
  {
    name: "Real Estate Website",
    description: "A modern real estate website built with React.js and SCSS.",
    tech: "React.js | SCSS | Framer Motion",
    link: "https://real-estate-ten-woad.vercel.app/",
  },
  {
    name: "Portfolio Website",
    description: "Personal portfolio website with smooth animations.",
    tech: "React.js | Framer Motion | CSS",
    link: "https://sajawalbasir-portfolio-web.vercel.app/",
  },
  // {
  //   name: "E-commerce App",
  //   description: "Full-featured e-commerce application with cart and payment integration.",
  //   tech: "React.js | Redux | Stripe API",
  //   link: "#",
  // },
  {
    name: "Edusity",
    description: "Full-featured e-commerce application with cart and payment integration.",
    tech: "React.js | Redux | Stripe API",
    link: "https://edusity-woad-two.vercel.app/",
  },
  
];

const Projects = () => {
  return (
    <section className="projects-container" id="projects">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, rotateY: 5, rotateX: 3 }}
          >
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span>{project.tech}</span>
            <a href={project.link} className="project-link">
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
