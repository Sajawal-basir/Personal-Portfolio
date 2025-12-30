import React from "react";
import { motion } from "framer-motion";
import "./Skills.scss";

const skills = [
  { name: "React.js", level: 80 },
  { name: "JavaScript", level: 85 },
  { name: "HTML/CSS", level: 95 },
  { name: "SCSS", level: 90 },
  { name: "Framer Motion", level: 75 },
  { name: "Git/GitHub", level: 80 },
];

const Skills = () => {
  return (
    <section className="skills-container">
      <h2>My Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={skill.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3>{skill.name}</h3>
            <div className="skill-bar">
              <motion.div
                className="skill-level"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>
            <span>{skill.level}%</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
