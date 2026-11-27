import React from 'react';
import '../styles/Resume.css';

const Resume = () => {
  return (
    <div className="resume-page">
      <h1 className="name">BATTA VENKATA SAI DHANUSH</h1>
      <p className="location">Kadapa, Andhra Pradesh</p>
      <p className="contact">
        📞 +91 7386345855 | 📧 battadhanushd@gmail.com | <a href="#" target="_blank">Portfolio</a> | <a href="https://www.linkedin.com/in/" target="_blank">LinkedIn</a>
      </p>

      <section>
        <h2>Objective</h2>
        <p>
          A dedicated computer science engineering graduate with a strong academic record and experience in cross-team collaboration.
          Passionate about designing, implementing, and securing software, with a commitment to delivering high-quality results and service.
        </p>
      </section>

      <section>
        <h2>Education</h2>
        <ul>
          <li><strong>B.Tech - CSE</strong> | AITS Kadapa | 2024–2027 | CGPA: 7.7</li>
          <li><strong>Diploma - Civil</strong> | CBIT Proddatur | 2021–2024 | Percentage: 73% </li>
          <li><strong>SSC</strong> | Muncipal Corporation High School Kadapa | 2020–2021 | CGPA: 8.2</li>
        </ul>
      </section>

      <section>
        <h2>Technical Skills</h2>
        <ul>
          <li><strong>Languages:</strong> Python, MySQL, JavaScript</li>
          <li><strong>Frameworks & Tech:</strong> HTML, CSS, Bootstrap, ReactJS, NodeJS, ExpressJs</li>
          <li><strong>Tools:</strong> Git, VS Code, Canva</li>
          <li><strong>Others:</strong> DBMS, Communication, Leadership, Teamwork</li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        
        <div className="project">
          <h3>🌐 Personal Portfolio Website</h3>
          <ul>
            <li>Responsive portfolio highlighting skills, resume, projects, and certificates.</li>
            <li><strong>Tech Stack:</strong> HTML, CSS, JS</li>
          </ul>
        </div>
      </section>


      <section>
        <h2>Certifications & Workshops</h2>
        <ul>
          <li>🎓 Google Cloud Generative AI  – Smart bridge</li>
          <li>📜 Junior Software Developer – PM SynchroServe</li>
          <li>🛠️ Real-Time Project Certification – Portfolio</li>
        </ul>
      </section>

      <section>
        <h2>Extra Curricular Activities</h2>
        <ul>
          <li><strong>📢 Soft Skills:</strong> Problem-Solving,Communication Skills,Quick Learning,Critical Thinking,Time Management.</li>
          <li><strong>🧑‍🏫 Class Representative:</strong> Bridged communication between students and faculty, organized academic discussions.</li>
        </ul>
      </section>
    </div>
  );
};

export default Resume;
