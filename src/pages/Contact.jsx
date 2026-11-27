import React, { useState } from "react";
import "../styles/Contact.css";
import { send } from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  function changeHandler(e) {
    const {name,value} = e.target;
    setFormData({...formData,[name]:value});
  };

  function handleSubmit(e) {
    e.preventDefault();

    send(
      import.meta.env.SERVICE_ID,
      import.meta.env.TEMPLATE_ID,
      formData,
      import.meta.env.PUBLIC_KEY
    ).then(
      (result) => {
        console.log("Email sent:", result.text);
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      },
      (error) => {
        console.error("Email send failed:", error.text);
        alert("Failed to send message.");
      }
    );
  }


  return (
    <div className="wrap">
      <div className="contact-wrapper">
        <h2 className="contact-title">Contact Me</h2>
        <div className="contact-section">

          <div className="contact-map">
     <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3863.145818321144!2d78.82966907488316!3d14.476314985995392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTTCsDI4JzM0LjciTiA3OMKwNDknNTYuMSJF!5e0!3m2!1sen!2sin!4v1778218997865!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              loading="lazy" >
            </iframe>
          </div>

          <div className="contact-form">
            <form onSubmit={handleSubmit}>

              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                required
                onChange={changeHandler}
                placeholder="Enter your name"
              />

              <label>Your Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                required
                onChange={changeHandler}
                placeholder="Enter your email"
              />

              <label>Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                required
                onChange={changeHandler}
                rows="5"
                placeholder="Write your message here..."
              ></textarea>

              <button type="submit">Send Message</button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;