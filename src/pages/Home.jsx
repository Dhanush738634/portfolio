import React, { useEffect, useRef, useState } from 'react';
import '../styles/Home.css';
import profileImg from '../assets/profile.jpeg';
import { Link } from 'react-router-dom';

export default function Home() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

useEffect(() => {
  if (!vantaEffect && window.VANTA && window.THREE && vantaRef.current) {
    const effect = window.VANTA.BIRDS({
      el: vantaRef.current,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      backgroundColor: 0x0f172a,
      color1: 0x38bdf8,
      color2: 0xffffff,
    });

    setVantaEffect(effect);
  }

  return () => {
    if (vantaEffect) vantaEffect.destroy();
  };
}, [vantaEffect]);

  return (
    <div ref={vantaRef} className="home-vanta">
      <div className="home-content">
        <div className="text-section">
          <h1>Hello, I'm <span className="highlight">Dhanush</span></h1>
          <h2>Full Stack Developer | React Enthusiast</h2>
          <p>
            I build responsive and interactive web applications using modern frontend technologies.
            Passionate about clean UI and great user experience.
          </p>
          <Link to="/resume" className="resume-button">View Resume</Link>
        </div>

        <div className="image-section">
          <img src={profileImg} alt="Profile" />
        </div>
      </div>
    </div>
  );
}
