import React from 'react';
import { Award, ExternalLink, CheckCircle, Info, FileText } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import '../styles/Certificates.css';

const Certificates = () => {
  return (
    <section id="certificates" className="section certificates-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Award size={14} />
            <span>Credentials &amp; Learning</span>
          </div>
          <h2 className="section-title">
            Certifications &amp; <span className="text-gradient">Credentials</span>
          </h2>
          <p className="section-subtitle">
            Structured showcase for verified technical credentials, academic honors, and specialization certificates.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="certificates-grid">
          {certificatesData.map((cert) => (
            <div key={cert.id} className="certificate-card glass-card">
              
              {/* Certificate Image Frame */}
              <div className="cert-image-box">
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="cert-image" 
                  loading="lazy" 
                />
                <div className="cert-badge-overlay">
                  <span className="cert-tag">Credential Placeholder</span>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="cert-content">
                <div className="cert-issuer-row">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-date">{cert.date}</span>
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-desc">{cert.description}</p>

                <div className="cert-footer">
                  <span className="cert-id-tag">ID: {cert.credentialId}</span>
                  
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-outline cert-verify-btn"
                  >
                    <span>View / Verify</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Informational Guidance Notice (Transparent & Helpful) */}
        <div className="cert-guide-box glass-card">
          <div className="guide-icon-wrapper">
            <Info size={20} className="icon-cyan" />
          </div>
          <div className="guide-content">
            <h4 className="guide-title">Customizing Your Verified Certificates</h4>
            <p className="guide-desc">
              To add your real certificate titles, issuing bodies (e.g. Coursera, HackerRank, freeCodeCamp, IEEE, University), verification URLs, and credential images, simply update the entries in <code>src/data/portfolioData.js</code>. No layout adjustments required!
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Certificates;
