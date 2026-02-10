import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../css/skills.css";

export default function Skills() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return (
    <section className="skills-section" id="skills">
      <h2 className="section-title" data-aos="fade-up">
        Skills
      </h2>

      <div className="skills-grid">
        <div className="skill-card" data-aos="zoom-in">HTML</div>
        <div className="skill-card" data-aos="zoom-in">CSS</div>
        <div className="skill-card" data-aos="zoom-in">Bootstrap</div>
        <div className="skill-card" data-aos="zoom-in">JavaScript</div>
        <div className="skill-card" data-aos="zoom-in">React</div>
        <div className="skill-card" data-aos="zoom-in">Django</div>
        <div className="skill-card" data-aos="zoom-in">SQL</div>
        <div className="skill-card" data-aos="zoom-in">Machine Learning</div>
        <div className="skill-card" data-aos="zoom-in">Power BI</div>
        <div className="skill-card" data-aos="zoom-in">Excel</div>
      </div>
    </section>
  );
}
