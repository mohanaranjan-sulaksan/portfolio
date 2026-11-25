import React, { useState } from 'react';
import {
  GraduationCap,
  Code2,
  Cpu,
  Database,
  MapPin,
  Sparkles
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import '../styles/About.css';

const About = () => {
  const [avatarSrc, setAvatarSrc] = useState(personalInfo.profileImage);

  return (
    <section id="about" className="section about-section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>Profile &amp; Background</span>
          </div>
          <h2 className="section-title">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="section-subtitle">
            {personalInfo.title} pursuing {personalInfo.education.degree} at the {personalInfo.university}.
          </p>
        </div>

        {/* Main About Grid */}
        <div className="about-grid">

          {/* Left Column: Visual Profile Card */}
          <div className="about-visual-column">
            <div className="about-card-profile glass-card">
              <div className="avatar-wrapper">
                <img
                  src={avatarSrc}
                  alt={`${personalInfo.fullName} - ${personalInfo.title}`}
                  className="avatar-image"
                  onError={() => {
                    if (avatarSrc !== '/assets/avatar.svg') {
                      setAvatarSrc('/assets/avatar.svg');
                    }
                  }}
                />
              </div>

              <div className="profile-details">
                <h3 className="profile-name">{personalInfo.fullName}</h3>
                <p className="profile-role">{personalInfo.title}</p>
                <div className="profile-location">
                  <MapPin size={15} className="icon-cyan" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="profile-status-box">
                <span className="status-dot"></span>
                <span>{personalInfo.status}</span>
              </div>

              {/* Quick Metadata List */}
              <div className="profile-meta-list">
                <div className="meta-item">
                  <span className="meta-label">University</span>
                  <span className="meta-value">{personalInfo.university}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Current Year</span>
                  <span className="meta-value">{personalInfo.education.currentYear}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">GPA</span>
                  <span className="meta-value">{personalInfo.education.gpa}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Engineering Pillars */}
          <div className="about-content-column">

            {/* Bio Narrative */}
            <div className="about-bio-card glass-card">
              <h3 className="about-heading">
                Building Full-Stack &amp; Integrated Software
              </h3>

              <div className="bio-paragraphs">
                {personalInfo.aboutText.map((paragraph, index) => (
                  <p key={index} className="bio-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Education Highlight Card */}
            <div className="education-card glass-card">
              <div className="education-icon-box">
                <GraduationCap size={24} className="icon-cyan" />
              </div>
              <div className="education-body">
                <div className="education-badge">Academic Qualification</div>
                <h4 className="education-degree">{personalInfo.education.degree}</h4>
                <div className="education-school">
                  {personalInfo.education.institution} &bull; {personalInfo.education.currentYear} &bull; GPA: {personalInfo.education.gpa}
                </div>

                <div className="education-tags-wrapper">
                  <span className="tags-label">Core Focus Areas:</span>
                  <div className="education-tags">
                    {personalInfo.education.focus.map((item, idx) => (
                      <span key={idx} className="tag-badge">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Engineering Pillars Grid */}
            <div className="pillars-grid">

              <div className="pillar-item glass-card">
                <div className="pillar-icon-box">
                  <Code2 size={20} className="icon-cyan" />
                </div>
                <div>
                  <h5 className="pillar-title">Full-Stack Web Dev</h5>
                  <p className="pillar-desc">
                    Building responsive interfaces with React.js connected to Node.js and Express.js RESTful APIs.
                  </p>
                </div>
              </div>

              <div className="pillar-item glass-card">
                <div className="pillar-icon-box">
                  <Database size={20} className="icon-indigo" />
                </div>
                <div>
                  <h5 className="pillar-title">Databases &amp; Auth</h5>
                  <p className="pillar-desc">
                    Implementing PostgreSQL persistence, JWT authentication, search/filtering, and dashboard statistics.
                  </p>
                </div>
              </div>

              <div className="pillar-item glass-card">
                <div className="pillar-icon-box">
                  <Cpu size={20} className="icon-emerald" />
                </div>
                <div>
                  <h5 className="pillar-title">Integrated Systems</h5>
                  <p className="pillar-desc">
                    Collaborating on map-based web apps with Google APIs and software-hardware access systems.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
