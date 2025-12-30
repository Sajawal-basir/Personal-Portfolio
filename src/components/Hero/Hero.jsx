import { motion } from "framer-motion";
import "./Hero.scss";
import profilePic from "../../assets/profile1.png"; // Replace with your image path

const textVariant = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, staggerChildren: 0.2 },
  },
};

const Hero = () => {
  return (
    <section className="hero">
      <motion.div
        className="content"
        variants={textVariant}
        initial="hidden"
        animate="visible"
      >
        <div className="text">
          <motion.h1 variants={textVariant}>
            Hi, I'm <span>Sajawal</span>
          </motion.h1>
          <motion.p variants={textVariant}>
            Frontend Developer | React.js
          </motion.p>
          <motion.a
            href="#projects"
            className="hero-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            View Projects
          </motion.a>
        </div>

        <motion.div
          className="image"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img src={profilePic} alt="Sajawal" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
