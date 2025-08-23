// src/components/Skills.js
import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  return (
    <section id="skills" className="py-5 bg-light" style={{minHeight: '100vh'}}>
      <div className="container py-5">
        <h2 className="text-center mb-5 fw-bold">My Skills</h2>
        
        <div className="row">
          {portfolioData.skills.map((skill, index) => (
            <div key={index} className="col-md-6 mb-4 animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-2">
                    <h5 className="card-title">{skill.name}</h5>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="progress" style={{height: '10px'}}>
                    <div 
                      className="progress-bar bg-primary" 
                      role="progressbar" 
                      style={{width: `${skill.level}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;