import React from "react";
import { motion } from "framer-motion";
import "./Experience.scss";

const experiences = [
  {
    title: "Matric",
    company: "BISE Kohat",
    year: "2018-2020",
    description: "Completed Matriculation in Science, with subjects including Physics, Chemistry, Mathematics, and Biology, building a strong academic foundation."
  },
  {
    title: "Intermadiate",
    company: "BISE Kohat",
    year: "2020 - 2022",
    description: "Completed Intermediate education in Science, focusing on Physics, Chemistry, and Mathematics, and developing strong analytical and problem solving skills."
  },
  {
    title: "Cloud Computing",
    company: "NAVTTC",
    year: "2025",
    description: "Conpleted professional training in Cloud Computing, covering cloud fundamentals, experience with cloud platforms."
  },
  {
    title: "B.Sc. Computer Science",
    company: "Khushal Khan Khattak University Karak",
    year: "2022 - Present",
    description: "Pursuing a Bachelor's degree in Computer science, with strong focus on web development, programming fundamentals, databases, and modern web technologies."
  },
];

const Experience = () => {
  return (
    <section className="experience-container" id="experience">
      <h2>Experience & Education</h2>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <motion.div
            className="timeline-item"
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="timeline-content">
              <h3>{exp.title}</h3>
              <span>{exp.company} | {exp.year}</span>
              <p>{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
