import React, { useState } from 'react';
import {
  ArrowRight,
  FileDown,
  Mail,
  Github,
  Linkedin,
  Terminal,
  Cpu,
  Code,
  User
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import '../styles/Hero.css';

const Hero = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">

        {/* Left Column: Introduction & Call-to-Actions */}
        <div className="hero-content">

          {/* Availability Status Pill */}
          <div className="status-pill hero-status">
            <span className="status-dot"></span>
            <span>{personalInfo.status}</span>
          </div>

          {/* Main Greeting & Identity */}
          <h1 className="hero-title">
            Hi, I'm <span className="text-gradient">{personalInfo.fullName}</span>
          </h1>

          <h2 className="hero-headline">
            <span className="hero-role-accent">{personalInfo.title}</span> &amp; <br className="hero-break" />
            Computer Engineering Undergraduate
          </h2>

          <p className="hero-description">
            {personalInfo.education.currentYear} <strong>{personalInfo.education.degree}</strong> student at the{' '}
            <strong>{personalInfo.university}</strong> (GPA: {personalInfo.education.gpa}). Focused on building full-stack web applications and integrated software systems.
          </p>

          {/* Action Buttons */}
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={18} />
            </a>

            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="btn btn-secondary"
              title="Download CV"
            >
              <FileDown size={18} />
              <span>Download CV</span>
            </a>

            <a href="#contact" className="btn btn-outline">
              <Mail size={18} />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links Bar */}
          <div className="hero-socials">
            <span className="socials-label">Connect:</span>
            <div className="socials-group">
              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
                <span className="social-tooltip">GitHub</span>
              </a>

              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
                <span className="social-tooltip">LinkedIn</span>
              </a>

              <a
                href={`mailto:${personalInfo.socialLinks.email}`}
                className="social-icon-btn"
                aria-label="Email Address"
              >
                <Mail size={20} />
                <span className="social-tooltip">Email</span>
              </a>
            </div>
          </div>

        </div>

        {/* Right Column: Profile Photograph & Developer Terminal Window */}
        <div className="hero-visual">

          {/* Personal Profile Photograph */}
          <div className="hero-profile-wrapper">
            <div className="hero-profile-ring">
              <div className="hero-profile-frame">
                {!imgError ? (
                  <img
                    src={personalInfo.profileImage}
                    alt={`${personalInfo.fullName} - ${personalInfo.title}`}
                    className="hero-profile-img"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div
                    className="hero-profile-placeholder"
                    role="img"
                    aria-label={`${personalInfo.fullName} profile photo placeholder`}
                  >
                    <User size={48} className="placeholder-icon" />
                    <span className="placeholder-initials">MS</span>
                    <span className="placeholder-hint">profile.jpg</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sleek Developer Terminal Window */}
          <div className="terminal-window glass-card">

            {/* Terminal Top Window Controls */}
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="terminal-title">
                <Terminal size={14} className="terminal-icon" />
                <span>sulaksan@usjp-eng:~ (zsh)</span>
              </div>
              <div className="terminal-spacer"></div>
            </div>

            {/* Code Body */}
            <div className="terminal-body">
              <div className="code-line">
                <span className="code-comment">// Developer Profile</span>
              </div>
              <div className="code-line">
                <span className="code-keyword">const</span> <span className="code-variable">developer</span> = &#123;
              </div>
              <div className="code-line indent">
                <span className="code-prop">name</span>: <span className="code-string">"{personalInfo.fullName}"</span>,
              </div>
              <div className="code-line indent">
                <span className="code-prop">role</span>: <span className="code-string">"{personalInfo.title}"</span>,
              </div>
              <div className="code-line indent">
                <span className="code-prop">degree</span>: <span className="code-string">"{personalInfo.education.degree}"</span>,
              </div>
              <div className="code-line indent">
                <span className="code-prop">institution</span>: <span className="code-string">"{personalInfo.university}"</span>,
              </div>
              <div className="code-line indent">
                <span className="code-prop">year</span>: <span className="code-string">"{personalInfo.education.currentYear}"</span>,
              </div>
              <div className="code-line indent">
                <span className="code-prop">gpa</span>: <span className="code-string">"{personalInfo.education.gpa}"</span>,
              </div>
              <div className="code-line indent">
                <span className="code-prop">stack</span>: [
                <span className="code-string">"React.js"</span>,{' '}
                <span className="code-string">"Node.js"</span>,{' '}
                <span className="code-string">"Express.js"</span>,{' '}
                <span className="code-string">"PostgreSQL"</span>
                ]
              </div>
              <div className="code-line">
                &#125;;
              </div>
              <div className="code-line prompt-line">
                <span className="code-prompt">&gt;</span> developer.status()
              </div>
              <div className="code-line output-line">
                <span className="code-output">&#61;&gt; {personalInfo.status}</span>
              </div>
            </div>

            {/* Bottom floating badge */}
            <div className="terminal-footer">
              <div className="footer-chip">
                <Cpu size={14} className="chip-icon" />
                <span>Computer Engineering</span>
              </div>
              <div className="footer-chip">
                <Code size={14} className="chip-icon" />
                <span>Full-Stack Web</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Floating Key Highlights Strip */}
      <div className="container hero-stats-container">
        <div className="hero-stats-grid">
          <div className="stat-card glass-card">
            <div className="stat-number">{personalInfo.education.currentYear}</div>
            <div className="stat-label">{personalInfo.university}</div>
            <div className="stat-sub">B.Sc. Engineering (Hons.) &bull; GPA: {personalInfo.education.gpa}</div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-number text-cyan">4 Projects</div>
            <div className="stat-label">Individual &amp; Group Work</div>
            <div className="stat-sub">JobTrack, Flappy Bird, Bus Tracking, IntelliGate</div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-number text-emerald">Full-Stack</div>
            <div className="stat-label">{personalInfo.title}</div>
            <div className="stat-sub">React.js, Node.js, Express.js, PostgreSQL</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
