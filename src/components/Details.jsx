import React from 'react'
import '../css/details.css';
export default function Details() {
  return (
    <div>
         
    <section className="contact-section" id="contact">
      <h2 className="section-title" data-aos="fade-up">
        Contact Me
      </h2>

      <p className="contact-subtitle" data-aos="fade-up" data-aos-delay="200">
        Let’s connect and build something amazing together
      </p>

      <div className="contact-container">
        <div className="contact-card" data-aos="fade-right">
          <h3>Get in Touch</h3>
          <p>Email: <span>irfanct2003@gmail.com</span></p>
          <p>Phone: <span>+91 9947599817</span></p>
          <p>Location: <span>Kollam,Kerala</span></p>
        </div>

       
      </div>
    </section>
    </div>
  )
}
