import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import "../css/header.css";
import myimage from "../assets/mypic.jpeg";

export default function Heads() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <section className="intro-section">
      <div className="intro-content">

        {/* Text Section */}
        <div
          className="text-section"
          data-aos="fade-right"
        >
          <h1>
            Hi, I’m <span className="highlight">Muhammed Irfan</span>
          </h1>

          <h2 data-aos="fade-up" data-aos-delay="200">
            Software Developer (Full Stack Python)
          </h2>

          <p className="goal" data-aos="fade-up" data-aos-delay="400">
            Passionate about building scalable, user-friendly web applications.
            My career goal is to grow as a full-stack engineer, contribute to
            impactful projects, and continuously improve my skills in modern
            technologies.
          </p>
        </div>

        {/* Image Section */}
        <div
          className="image-section"
          data-aos="fade-left"
        >
          <img src={myimage} alt="Profile" />
        </div>

      </div>
    </section>
  );
}
