import React from "react";
import "../styles/Footer.css";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-icons">
        <a href="#" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
        <a href="#" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
        <a href="#" target="_blank" rel="noreferrer">
          <FaTwitter />
        </a>
        <a href="#" target="_blank" rel="noreferrer">
          <FaInstagram />
        </a>
      </div>

      <p className="footer-text">
        © {new Date().getFullYear()} All Rights Reserved | Made with ❤️ by <strong>WeMade</strong>
      </p>
    </footer>
  );
};

export default Footer;
