import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import "./Footer.scss";

const Footer = () => {
  return (
    <motion.footer
      className="footer-container"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="footer-content">
        <h3>Sajawal</h3>
        <p>© 2025 All rights reserved.</p>
        <div className="social-icons">
          <a href="https://github.com/Sajawal-basir" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/sajawal-basir-70a9ba296?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://www.facebook.com/sajawal.basir.9?checkpoint_src=any" target="_blank" rel="noreferrer">
            {/* <FaTwitter /> */}
            <FaFacebook/>
          </a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
