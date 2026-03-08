import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      <div className="container hero-content animate-fade-in">
        <div className="hero-badge">
          <span className="safety-pulse"></span>
          Certified Safety Excellence
        </div>
        
        <h1 className="hero-title">
          Empowering Your <span className="text-gradient">Safety Journey</span>
        </h1>
        
        <p className="hero-subtitle">
          Modern, digitalized training solutions for high-impact safety organizations. 
          Expertise-driven paths for professional certification and career growth.
        </p>
        
        <div className="hero-actions">
          <button className="btn-primary">Explore Courses</button>
          <button className="btn-secondary">Book Appointment</button>
        </div>
      </div>
      
      <div className="hero-scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
