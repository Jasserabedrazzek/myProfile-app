// src/components/About.js
import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  const [showZoom, setShowZoom] = useState(false);

  return (
    <section id="about" className="py-5" style={{backgroundColor: '#073b4c', color: 'white', minHeight: '100vh'}}>
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6 animate-fade-in">
            <h4 className="mb-3">Welcome Here!</h4>
            <h1 className="display-4 fw-bold mb-3">
              Hi I'm <span className="text-warning">{portfolioData.name.split(' ')[0]}</span>
            </h1>
            <h2 className="mb-4">A Web Developer</h2>
            <p className="lead">{portfolioData.bio}</p>
          </div>
          
          <div className="col-lg-6 text-center animate-slide-in-right">
            <img 
              src="/images/photo_pro.jpg" 
              alt={portfolioData.name}
              className="img-fluid rounded-circle shadow-lg pro-img"
              style={{width: '70%', border: '3px solid white', cursor: 'pointer'}}
              onClick={() => setShowZoom(true)}
            />
          </div>
        </div>
      </div>

      {/* Image Zoom Modal */}
      {showZoom && (
        <div 
          className="modal show d-block" 
          tabIndex="-1" 
          onClick={() => setShowZoom(false)}
          style={{backgroundColor: 'rgba(0,0,0,0.8)'}}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-transparent border-0">
              <div className="modal-header border-0 justify-content-end">
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setShowZoom(false)}
                ></button>
              </div>
              <div className="modal-body text-center">
                <img 
                  src="/images/photo_pro.jpg" 
                  alt={portfolioData.name}
                  className="img-fluid rounded shadow"
                  style={{maxHeight: '80vh'}}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;