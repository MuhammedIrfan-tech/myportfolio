import React from 'react';
import '../css/Projects.css';

const projects = [
  {
    title: "On-Demand Service Booking Platform",
    tech: "Django, HTML, CSS, Bootstrap",
    points: [
      "Role-based web app connecting customers and service providers",
      "Authentication & dashboards for customers and providers",
      "Service providers can add & manage service listings",
      "Customers can browse and book services",
      "Responsive UI using Bootstrap & Django templates",
    ],
  },
  {
    title: "Placement Portal Website",
    tech: "Django, HTML, CSS, Bootstrap",
    points: [
      "Campus recruitment management system",
      "Role-based authentication for students & companies",
      "Job posting and application modules",
      "Application status tracking system",
      "Server-side rendered UI using Django templates",
      "Database handling using Django ORM",
    ],
  },
  {
    title: "Hotel Booking Budget Estimator",
    tech: "Django, Python, Machine Learning",
    points: [
      "Budget estimation based on user inputs",
      "Machine Learning model using Lasso Regression",
      "Optimized feature selection for prediction",
      "Interactive forms and dashboards",
      "Improved user experience with clean UI",
    ],
  },
];

const Projects = () => {
  return (
    <div className="container py-5">
      <h2
        className="text-center text-light mb-5"
        data-aos="fade-down"
      >
        🚀 My Projects
      </h2>

      <div className="row g-4 justify-content-center">
        {projects.map((project, index) => (
          <div
            key={index}
            className="col-xl-4 col-lg-6 col-md-12 d-flex justify-content-center"
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className="card project-card h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{project.title}</h5>

                <span className="badge bg-dark mb-3">
                  {project.tech}
                </span>

                <ul className="project-list">
                  {project.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

               
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
