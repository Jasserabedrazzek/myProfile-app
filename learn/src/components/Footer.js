// src/components/Footer.js
import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="py-4 bg-dark text-white">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0">&copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <a 
              href={portfolioData.social.facebook} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white me-3 fs-5"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="text-white me-3 fs-5">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-white fs-5">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;