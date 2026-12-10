import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function About() {
  const credentials = [
    { label: 'DEGREE', value: 'B.Tech — IT (IoT)', color: 'var(--color-lavender)' },
    { label: 'INSTITUTION', value: 'MITS Gwalior', color: 'var(--color-yellow)' },
    { label: 'DURATION', value: '2024–2028', color: 'var(--color-lavender)' },
    { label: 'ACADEMIC MERIT', value: 'CGPA 8.02 / 10', color: 'var(--color-yellow)' }
  ];

  return (
    <section id="about" className="section-cream" style={{ borderTop: '2px solid #191919' }}>
      <div className="container">
        
        {/* Section Label Badge */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span className="badge-lavender">
            [ 01 // IDENTITY & PHILOSOPHY ]
          </span>
        </div>

        {/* 2-Column Asymmetric Composition */}
        <div className="about-grid">
          {/* Left Column: Asymmetric Editorial Photo Card & Floating Labels */}
          <div className="about-visual-wrap" style={{ position: 'relative', paddingRight: '10px', paddingBottom: '10px' }}>
            
            {/* Background offset decorative box */}
            <div style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              right: '0',
              bottom: '0',
              backgroundColor: 'var(--color-lavender)',
              border: '2px solid #191919',
              borderRadius: 'var(--radius-lg)',
              zIndex: 0
            }} />

            {/* Front Photo Container */}
            <div style={{
              position: 'relative',
              zIndex: 1,
              backgroundColor: '#FFFFFF',
              border: '2.5px solid #191919',
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(0.85rem, 2.5vw, 1.25rem)',
              boxShadow: '6px 6px 0 #191919'
            }}>
              <div style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '2px solid #191919',
                aspectRatio: '4 / 4.8',
                backgroundColor: 'var(--bg-cream-darker)'
              }}>
                <img
                  src={PERSONAL_INFO.photo}
                  alt={PERSONAL_INFO.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Small Floating Pill inside */}
              <div style={{
                marginTop: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px'
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontWeight: '800', fontSize: '1.1rem', color: '#191919' }}>
                    Yatharth Gupta
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-muted)' }}>
                    Gwalior, Madhya Pradesh, India
                  </div>
                </div>

                <span style={{
                  backgroundColor: 'var(--color-yellow)',
                  border: '1.5px solid #191919',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-pill)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: '700'
                }}>
                  STUDENT ARCHITECT
                </span>
              </div>
            </div>

            {/* Floating Lavender Label Top-Right */}
            <div className="about-cgpa-badge" style={{
              backgroundColor: 'var(--color-yellow)',
              border: '2px solid #191919',
              borderRadius: 'var(--radius-pill)',
              padding: '6px 14px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: '800',
              boxShadow: '3px 3px 0 #191919'
            }}>
              CGPA: 8.02 / 10
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Floating Academic Badges */}
          <div>
            <h2 className="flow-heading" style={{ marginBottom: '1.5rem' }}>
              Curious by nature.<br />
              <span className="serif-italic" style={{ color: 'var(--color-blue)' }}>
                Engineer by practice.
              </span>
            </h2>

            {/* Exact User Intro Copy */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
              <p style={{ fontSize: '1.18rem', color: '#191919', lineHeight: '1.65', fontWeight: '500' }}>
                "I'm Yatharth Gupta, an IT-IoT undergraduate who enjoys exploring how software, machine learning, and connected systems can solve real-world problems."
              </p>

              <p style={{ fontSize: '1.05rem', color: 'var(--color-muted)', lineHeight: '1.65' }}>
                "From developing machine learning models and full-stack applications to experimenting with microcontrollers and IoT, I enjoy learning by building."
              </p>
            </div>

            {/* 4 Academic Spec Badges Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
              gap: '12px',
              marginBottom: '2.25rem'
            }}>
              {credentials.map((c, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: c.color,
                    border: '2px solid #191919',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem 1.25rem',
                    boxShadow: '4px 4px 0 #191919'
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: '700', color: '#191919' }}>
                    {c.label}
                  </div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontWeight: '800', fontSize: '1.05rem', color: '#191919', marginTop: '2px' }}>
                    {c.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Resume Button */}
            <a
              href={PERSONAL_INFO.resume}
              download="Yatharth_Gupta_Resume.pdf"
              className="btn-cta-black"
            >
              <span>DOWNLOAD CURRICULUM VITAE</span>
              <span>↓</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
