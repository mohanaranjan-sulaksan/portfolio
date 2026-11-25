import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown, Code2, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Toggle navbar background on scroll
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section
      const sections = ['hero', 'about', 'skills', 'projects', 'certificates', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header className={`navbar-header ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <a href="#hero" className="navbar-logo" onClick={handleNavClick}>
          <div className="logo-icon">
            <Code2 size={20} className="icon-cyan" />
          </div>
          <span className="logo-text">
            Sulaksan<span className="logo-dot">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar-nav desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name} className="nav-item">
                <a
                  href={link.href}
                  className={`nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Button: Download CV */}
        <div className="navbar-actions desktop-actions">
          <a
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeFileName}
            className="btn btn-sm btn-outline nav-cv-btn"
            title="Download Mohanaranjan Sulaksan's CV"
          >
            <FileDown size={15} />
            <span>Download CV</span>
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.name} className="mobile-nav-item">
              <a
                href={link.href}
                className={`mobile-nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li className="mobile-nav-item mobile-cta-item">
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="btn btn-primary mobile-cv-btn"
              onClick={handleNavClick}
            >
              <FileDown size={18} />
              <span>Download CV</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
