import React from 'react';
import { 
  Code, 
  Layout, 
  Server, 
  Terminal, 
  Wrench, 
  Layers, 
  CheckCircle,
  Sparkles
} from 'lucide-react';
import { skillCategories } from '../data/skillsData';
import '../styles/Skills.css';

const Skills = () => {
  // Helper to render the appropriate category icon
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Code':
        return <Code size={22} className="icon-cyan" />;
      case 'Layout':
        return <Layout size={22} className="icon-emerald" />;
      case 'Server':
        return <Server size={22} className="icon-indigo" />;
      case 'Terminal':
        return <Terminal size={22} className="icon-amber" />;
      default:
        return <Layers size={22} className="icon-cyan" />;
    }
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Wrench size={14} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="section-subtitle">
            Core technologies, programming languages, frameworks, and engineering tools I utilize to construct software.
          </p>
        </div>

        {/* Skills Category Grid */}
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category-card glass-card">
              
              {/* Category Header */}
              <div className="category-header">
                <div className="category-icon-wrapper">
                  {getCategoryIcon(category.icon)}
                </div>
                <div>
                  <h3 className="category-title">{category.title}</h3>
                  <p className="category-desc">{category.description}</p>
                </div>
              </div>

              {/* Skills Pill List */}
              <div className="skills-list">
                {category.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx} 
                    className={`skill-pill ${skill.highlight ? 'skill-highlight' : ''}`}
                  >
                    <div className="skill-pill-main">
                      <span className="skill-bullet">&#9670;</span>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Skill Summary Banner */}
        <div className="skills-focus-banner glass-card">
          <div className="focus-badge">
            <Sparkles size={16} className="icon-cyan" />
            <span>Full-Stack Foundation</span>
          </div>
          <p className="focus-text">
            Hands-on experience building full-stack web applications with <strong>React.js</strong>,{' '}
            <strong>Node.js</strong>, <strong>Express.js</strong>, and <strong>PostgreSQL</strong>,
            alongside <strong>Google APIs</strong> and software-hardware integration in university group projects.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Skills;
