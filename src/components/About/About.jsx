import { motion } from "framer-motion";
import "./About.scss";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-wrapper">

        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>About Me</h2>
          <p>
            I’m <span>Sajawal</span>, a passionate <span>Frontend Developer</span> 
            who loves building modern, animated, and user-friendly web interfaces.
          </p>
          <p>
            I focus on writing clean code, crafting smooth animations, and
            delivering responsive designs that feel premium and interactive.
          </p>
        </motion.div>

        <motion.div
          className="about-cards"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="card">
            <h3>Clean Code</h3>
            <p>Readable, scalable, and maintainable React code.</p>
          </div>

          <div className="card">
            <h3>Modern UI</h3>
            <p>Dark themes, gradients, and advanced animations.</p>
          </div>

          <div className="card">
            <h3>Performance</h3>
            <p>Optimized components and smooth interactions.</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;