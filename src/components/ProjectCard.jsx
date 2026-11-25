import React, { useState } from 'react';
import {
  Github,
  ExternalLink,
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  Briefcase,
  Gamepad2,
  Bus,
  ShieldCheck,
  Code2
} from 'lucide-react';
import '../styles/Projects.css';

const PROJECT_ICONS = {
  Briefcase,
  Gamepad2,
  Bus,
  ShieldCheck
};

const ProjectCard = ({ project }) => {
  const [showHighlights, setShowHighlights] = useState(false);
  const IconComponent = PROJECT_ICONS[project.icon] || Code2;
  const hasActions = Boolean(project.github || project.demo);

  return (
    <div className="project-card glass-card">

      {/* Project Image Banner */}
      <div className="project-image-box">
        <img
          src={project.image}
          alt={project.title}
          className="project-image"
          loading="lazy"
        />
        <div className="project-category-overlay">
          <span className="category-badge">
            <IconComponent size={13} />
            <span>{project.category}</span>
          </span>
        </div>
      </div>

      {/* Project Card Content */}
      <div className="project-body">

        <div className="project-header-group">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-tagline">{project.tagline}</p>
        </div>

        <p className="project-description">
          {project.description}
        </p>

        {/* Tech Stack Badges */}
        <div className="project-tech-stack">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="tag-badge">
              {tag}
            </span>
          ))}
        </div>

        {/* Highlights Accordion Toggle */}
        <div className="project-highlights-section">
          <button
            type="button"
            className="highlights-toggle-btn"
            onClick={() => setShowHighlights(!showHighlights)}
            aria-expanded={showHighlights}
          >
            <span className="highlights-toggle-text">
              <Layers size={14} className="icon-cyan" />
              {showHighlights ? 'Hide Key Features' : 'View Key Features'}
            </span>
            {showHighlights ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {showHighlights && (
            <ul className="highlights-list">
              {project.highlights.map((highlight, hIdx) => (
                <li key={hIdx} className="highlight-item">
                  <Check size={14} className="icon-emerald" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Card Actions Footer (only rendered when valid links exist) */}
        {hasActions && (
          <div className="project-actions">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline project-btn"
                title="View Source on GitHub"
              >
                <Github size={16} />
                <span>GitHub Code</span>
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-primary project-btn"
              >
                <span>Live Preview</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}

      </div>

    </div>
  );
};

export default ProjectCard;
