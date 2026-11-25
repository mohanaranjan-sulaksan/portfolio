import React from 'react';
import { ArrowUp, Code2, Github, Linkedin, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import '../styles/Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-wrapper">
      <div className="container">
        
        {/* Top Footer Section */}
        <div className="footer-top">
          
          {/* Logo & Bio Column */}
          <div className="footer-brand-column">
            <a href="#hero" className="footer-logo">
              <div className="logo-icon">
                <Code2 size={20} className="icon-cyan" />
              </div>
              <span className="logo-text">
                Sulaksan<span className="logo-dot">.dev</span>
              </span>
            </a>
            <p className="footer-brand-bio">
              {personalInfo.title} &amp; {personalInfo.education.currentYear} Computer Engineering undergraduate at the {personalInfo.university}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-column">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About Me</a></li>
              <li><a href="#skills">Technical Skills</a></li>
              <li><a href="#projects">Engineered Projects</a></li>
              <li><a href="#certificates">Certifications</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="footer-connect-column">
            <h4 className="footer-col-title">Social Profiles</h4>
            <div className="footer-social-icons">
              <a 
                href={personalInfo.socialLinks.github} 
                target="_blank" 
                rel="noreferrer" 
                className="footer-social-btn"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a 
                href={personalInfo.socialLinks.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="footer-social-btn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
            </div>
            <p className="footer-connect-note">
              Based in Sri Lanka &bull; Open for Remote &amp; On-Site Internships
            </p>
          </div>

        </div>

        {/* Bottom Footer Section */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} {personalInfo.fullName}. All rights reserved. Built with React &amp; Vite.
          </p>

          <button 
            type="button" 
            onClick={scrollToTop} 
            className="back-to-top-btn"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
