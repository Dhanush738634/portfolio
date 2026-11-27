import React from "react";
import "../styles/About.css";
import profilePic from "../assets/profile.jpeg";

function About(){
  return (
    <div className="about-wrapper">
      <h2 className="section-title">About</h2>
      <p className="section-intro">
        Hey there! I’m a full stack developer with a passion for creating clean, user-friendly interfaces.
        I’ve got hands-on experience with HTML, CSS, JavaScript, Bootstrap and ReactJS.
        Recently, I worked on real-time projects based on dental lab automation, which helped me sharpen my skills
        in developing practical solutions for real-world challenges.
      </p>

      <div className="about-main">
        <div className="about-left">
          <img src={profilePic} alt="Dhanush" />
        </div>

        <div className="about-right">
          <h3>Full Stack Developer.</h3>
          <p className="intro-text">
            <em>
              Hi, I’m Dhanush, a passionate Full stack Developer currently pursuing my B.Tech in Computer Science and
              Engineering, set to graduate in 2027. With a strong foundation in HTML, CSS, JavaScript, Bootstrap, and ReactJS, I thrive on
              creating, engaging and user-friendly interfaces.
            </em>
          </p>

          <div className="info-grid">
            <div className="info-item">
              <strong>📅 Date-Of-Birth:</strong> 02 July 2004
            </div>
            <div className="info-item">
              <strong>🎂 Age:</strong> 21
            </div>
            <div className="info-item">
              <strong>🌐 Website:</strong> <a href="#">Check Here</a>
            </div>
            <div className="info-item">
              <strong>🎓 Degree:</strong> B.Tech Computer Science
            </div>
            <div className="info-item">
              <strong>📞 Phone:</strong> +91 7386345855
            </div>
            <div className="info-item">
              <strong>📧 Email:</strong> battadhanushd@gmail.com
            </div>
            <div className="info-item">
              <strong>🏙️ City:</strong> Kadapa, Kadapa District
            </div>
            <div className="info-item">
              <strong>💼 Ready to Work:</strong> Yes
            </div>
          </div>

          <p className="final-text">
            I’ve worked on real-time projects including dental lab automation, which honed my ability to develop
            practical solutions and enhance user experience. I’m always eager to learn and explore new technologies to improve my skills further.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
