// src/components/Projects.js
import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="py-5" style={{minHeight: '100vh'}}>
      <div className="container py-5">
        <h2 className="text-center mb-5 fw-bold">My Projects</h2>
        
        <div className="row">
          {portfolioData.projects.map((project, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-4 animate-fade-in" style={{animationDelay: `${index * 0.2}s`}}>
              <div className="card h-100 shadow project-card">
                <div className="card-img-top" style={{height: '200px', overflow: 'hidden'}}>
                  <iframe 
                    src={project.preview}
                    title={project.title}
                    style={{width: '100%', height: '100%', border: 'none', pointerEvents: 'none', filter: 'grayscale(100%)'}}
                    loading="lazy"
                  ></iframe>
                </div>
                <div className="card-body">
                  <h5 className="card-title">{project.title}</h5>
                </div>
                <div className="card-footer bg-transparent border-0">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;