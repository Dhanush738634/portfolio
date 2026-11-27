import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import img from "../assets/profile.jpeg";
import '../styles/Navbar.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu(){
    setIsMenuOpen(!isMenuOpen);
  } 

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={img} alt="WeMade Logo" />
        <span className="brand-text">AITS</span>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        &#9776;
      </div>

      <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
        <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link></li>
        <li><Link to="/skills" onClick={() => setIsMenuOpen(false)}>Skills</Link></li>
        <li><Link to="/resume" onClick={() => setIsMenuOpen(false)}>Resume</Link></li>
        <li><Link to="/portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</Link></li>
        <li><Link to="/certificates" onClick={() => setIsMenuOpen(false)}>Certificates</Link></li>
        <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
      </ul>
    </nav>
  );
}


