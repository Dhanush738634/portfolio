import React from "react";
import "../styles/Certificates.css";
import cert0 from "../assets/certificates/cert0.jpeg"
import cert1 from "../assets/certificates/cert1.jpeg"
import cert2 from "../assets/certificates/cert2.jpeg"
const certificateData = [
  { id: 0, title: "Fundamentsls of quantum", image: cert0 },
  { id: 1, title: "NPTEL Cloud Computing", image: cert1 },
  { id: 2, title: "NPTEL Cloud Computing", image: cert2 },
];

const Certificates = () => {
  return (
    <div className="certificates-container">
      <h2 className="certificates-title">My Certificates</h2>
      <p className="certificates-subtext">
        Here are some of the certificates I’ve earned through workshops, online courses, and hands-on trainings.
      </p>

      <div className="certificates-grid">
        {certificateData.map((cert) => (
          <div key={cert.id} className="certificate-card">
            <img src={cert.image} alt={cert.title} />
            <h4>{cert.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
