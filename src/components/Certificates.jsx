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
                <iframe
                  src={`${cert.image}#toolbar=0&navpanes=0`}
                  title={cert.title}
                  className="cert-image"
                ></iframe>
                <div className="cert-badge-overlay">
                  <span className="cert-tag">Verified Certificate</span>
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

      </div>
    </section>
  );
};

export default Certificates;
