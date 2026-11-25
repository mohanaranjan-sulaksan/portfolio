import React, { useState } from 'react';
import { FolderGit2, Github } from 'lucide-react';
import { projectsData, personalInfo } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import '../styles/Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(projectsData.map((project) => project.category))];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <FolderGit2 size={14} />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subtitle">
            Individual full-stack applications and collaborative university projects showcasing web development, software-hardware integration, and game logic.
          </p>
        </div>

        {/* Filter Navigation Bar */}
        <div className="projects-filter-wrapper">
          <div className="projects-filters">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${filter === category ? 'active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* GitHub Profile Banner */}
        <div className="github-cta-banner glass-card">
          <div className="github-cta-content">
            <h3 className="github-cta-title">Connect on GitHub</h3>
            <p className="github-cta-desc">
              Visit my personal GitHub profile to follow my development journey and upcoming work.
            </p>
          </div>
          <a
            href={personalInfo.socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary github-cta-btn"
          >
            <Github size={18} />
            <span>Visit @mohanaranjan-sulaksan</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
