import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { 
  Mail, 
  Phone,
  Send, 
  MapPin, 
  Linkedin, 
  Github, 
  FileDown, 
  CheckCircle, 
  MessageSquare,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    loading: false,
    error: null
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.message) {
    setFormStatus({
      submitted: false,
      loading: false,
      error: 'Please fill in all required fields (Name, Email, Message).'
    });
    return;
  }

  setFormStatus({
    submitted: false,
    loading: true,
    error: null
  });

  try {
    await emailjs.send(
      'service_6av0frd',
      'template_2c44me6',
      {
        name: formData.name,
        email: formData.email,
        title: formData.subject || 'Portfolio Contact',
        message: formData.message
      },
      {
        publicKey: 'Kuld8IHn84KjpF5qA'
      }
    );

    setFormStatus({
      loading: false,
      submitted: true,
      error: null
    });

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

  } catch (error) {
    console.error('EmailJS Error:', error);

    setFormStatus({
      loading: false,
      submitted: false,
      error: 'Message could not be sent. Please try again.'
    });
  }
};

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <MessageSquare size={14} />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="section-subtitle">
            Interested in discussing software engineering internships, technical collaborations, or my project work? Reach out below!
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="contact-grid">
          
          {/* Left Column: Direct Info & Social Connect */}
          <div className="contact-info-column">
            
            <div className="contact-intro-card glass-card">
              <h3 className="contact-card-title">Looking for an Engineering Intern?</h3>
              <p className="contact-card-desc">
                I am actively seeking Software Engineering and Full Stack Developer internship roles. 
                Whether you have an opening, a question about my projects, or want to discuss technical ideas, I'd love to hear from you.
              </p>

              {/* Direct Info List */}
              <div className="contact-methods">
                
                <div className="contact-method-item">
                  <div className="method-icon-box">
                    <Mail size={18} className="icon-cyan" />
                  </div>
                  <div>
                    <span className="method-label">Email</span>
                    <a href={`mailto:${personalInfo.socialLinks.email}`} className="method-value">
                      {personalInfo.socialLinks.email}
                    </a>
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="method-icon-box">
                    <Phone size={18} className="icon-cyan" />
                  </div>
                  <div>
                    <span className="method-label">Phone</span>
                    <a href={`tel:${personalInfo.socialLinks.phone.replace(/\s+/g, '')}`} className="method-value">
                      {personalInfo.socialLinks.phone}
                    </a>
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="method-icon-box">
                    <MapPin size={18} className="icon-emerald" />
                  </div>
                  <div>
                    <span className="method-label">Education &amp; Location</span>
                    <span className="method-value">{personalInfo.university}, {personalInfo.location}</span>
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="method-icon-box">
                    <Sparkles size={18} className="icon-indigo" />
                  </div>
                  <div>
                    <span className="method-label">Status</span>
                    <span className="method-value text-emerald">{personalInfo.status}</span>
                  </div>
                </div>

              </div>

              {/* Download CV Callout Button */}
              <div className="cv-download-box">
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="btn btn-primary cv-full-btn"
                >
                  <FileDown size={18} />
                  <span>Download Complete Resume / CV</span>
                </a>
              </div>

              {/* Social Channels */}
              <div className="contact-social-row">
                <span className="social-row-label">Social Channels:</span>
                <div className="social-links-list">
                  <a 
                    href={personalInfo.socialLinks.linkedin} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="contact-social-pill"
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                  <a 
                    href={personalInfo.socialLinks.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="contact-social-pill"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="contact-form-column">
            <div className="contact-form-card glass-card">
              
              <h3 className="form-title">Send a Message</h3>
              <p className="form-subtitle">Fill in the form to drop an email or reach out directly.</p>

              {formStatus.submitted ? (
                <div className="form-success-banner">
                  <CheckCircle size={36} className="icon-emerald" />
                  <h4 className="success-title">Message Received!</h4>
                  <p className="success-desc">
                    Thank you for reaching out, I will review your message and get back to you as soon as possible.
                  </p>
                  <button 
                    type="button" 
                    className="btn btn-sm btn-outline"
                    onClick={() => setFormStatus({ submitted: false, loading: false, error: null })}
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  
                  {formStatus.error && (
                    <div className="form-error-banner">
                      <AlertCircle size={18} />
                      <span>{formStatus.error}</span>
                    </div>
                  )}

                  <div className="form-group-row">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">
                        Your Name <span className="required-star">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Jane Doe"
                        className="form-input"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Your Email <span className="required-star">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. jane@company.com"
                        className="form-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Internship Inquiry / Collaboration"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Message <span className="required-star">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details about the internship role, questions about my projects, or just say hello..."
                      className="form-input form-textarea"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary submit-btn"
                    disabled={formStatus.loading}
                  >
                    {formStatus.loading ? (
                      <span>Sending message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
