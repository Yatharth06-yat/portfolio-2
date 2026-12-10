import React, { useState } from 'react';
import { CERTIFICATES } from '../data/portfolioData';

export default function Timeline() {
  const [selectedCert, setSelectedCert] = useState(null);

  const timelineItems = [
    {
      period: '2024–2028',
      role: 'B.Tech — Information Technology (IoT)',
      org: 'Madhav Institute of Technology & Science, Gwalior',
      badge: 'ACADEMIC MERIT',
      color: 'var(--color-yellow)',
      desc: 'Established strong fundamentals in C++, Data Structures & Algorithms, discrete mathematics, and embedded IoT systems while maintaining an 8.02 CGPA.'
    },
    {
      period: '2026',
      role: 'Top 100 Project Selection',
      org: 'TATA INNOVATE 2026',
      badge: 'NATIONAL RECOGNITION',
      color: 'var(--color-lavender)',
      desc: 'Selected among the Top 100 projects nationwide out of approximately 7,000+ participating engineering teams.'
    },
    {
      period: '2026',
      role: 'Hackathon Finalist — MediAmbu Project',
      org: 'HACKSAGON 2026',
      badge: 'FINALIST TEAM PHYNKNIGHTS',
      color: 'var(--color-yellow)',
      desc: 'Engineered MediAmbu: an AI Emergency Alert, automated ambulance dispatch, and real-time medical triage hardware-software platform.'
    },
    {
      period: '2026',
      role: 'Best Project Award Winner',
      org: 'TERRANEX Engineering Showcase',
      badge: 'BEST PROJECT AWARD 🏆',
      color: 'var(--color-lavender)',
      desc: 'Awarded Best Project for TERRANEX: an autonomous AIoT underground mine rescue rover featuring ESP32 video streaming and edge CNN human classification.'
    },
    {
      period: 'August 2026 – Present',
      role: 'Data Science Intern',
      org: 'ALFIDO TECH',
      badge: 'INDUSTRY INTERNSHIP',
      color: 'var(--color-yellow)',
      desc: 'Practical exposure to enterprise data science workflows, predictive modeling pipelines, and exploratory data analysis.'
    },
    {
      period: '2024 – Present',
      role: 'IEEE RAS & IAS Organizer & PR Lead',
      org: 'IEEE MITS Student Branch',
      badge: 'STUDENT LEADERSHIP',
      color: 'var(--color-lavender)',
      desc: 'Organized robotics workshops, technical hackathons, and served as Public Relations Lead for university-wide IEEE outreach events.'
    }
  ];

  return (
    <section id="experience" className="section-cream" style={{ borderTop: '2px solid #191919' }}>
      <div className="container">
        
        {/* Section Badge */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span className="badge-yellow">
            [ 04 // MILESTONES & RECOGNITION ]
          </span>
        </div>

        <div style={{ maxWidth: '850px', marginBottom: '4rem' }}>
          <h2 className="flow-heading">
            Milestones along<br />
            <span className="serif-italic" style={{ color: 'var(--color-blue)' }}>
              the engineering road.
            </span>
          </h2>
          <p className="flow-sub">
            Verified hackathon final rankings, national innovation selections, internship experience, and academic standing.
          </p>
        </div>

        {/* Timeline Path with Yellow Blocks & Circular Markers */}
        <div style={{
          position: 'relative',
          paddingLeft: 'clamp(1.25rem, 4vw, 3rem)',
          borderLeft: '3px solid #191919',
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(1.5rem, 3.5vw, 2.5rem)',
          marginBottom: 'clamp(3rem, 6vw, 5rem)'
        }}>
          {timelineItems.map((item, idx) => (
            <div key={idx} style={{ position: 'relative' }}>
              {/* Circular Marker */}
              <div style={{
                position: 'absolute',
                left: 'calc(-1 * clamp(1.25rem, 4vw, 3rem) - 10px)',
                top: '24px',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                backgroundColor: item.color,
                border: '3px solid #191919',
                boxShadow: '2px 2px 0 #191919'
              }} />

              {/* Scaler-style Illustrated Block */}
              <div style={{
                backgroundColor: '#FFFFFF',
                border: '2.5px solid #191919',
                borderRadius: 'var(--radius-md)',
                padding: 'clamp(1.15rem, 3vw, 1.75rem) clamp(1.1rem, 3.5vw, 2rem)',
                boxShadow: '6px 6px 0 #191919',
                transition: 'all 0.2s ease'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.35rem',
                      fontWeight: '800',
                      color: 'var(--color-black)'
                    }}>
                      {item.period}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      fontWeight: '800',
                      backgroundColor: item.color,
                      border: '1.5px solid #191919',
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-pill)',
                      color: '#191919'
                    }}>
                      {item.badge}
                    </span>
                  </div>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: '800',
                  fontSize: '1.45rem',
                  color: '#191919',
                  lineHeight: '1.2',
                  marginBottom: '0.35rem'
                }}>
                  {item.role}
                </h3>

                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  color: 'var(--color-blue)',
                  fontWeight: '700',
                  marginBottom: '0.85rem'
                }}>
                  {item.org}
                </div>

                <p style={{
                  fontSize: '1rem',
                  color: 'var(--color-muted)',
                  lineHeight: '1.6'
                }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Verified Credential Badges & Certificate Gallery */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '10px' }}>
            <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: '800', fontSize: '1.75rem', color: '#191919' }}>
              Verified Certifications & Accreditations
            </h3>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-muted)' }}>
              [ CLICK TO ENLARGE CERTIFICATE ]
            </span>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))',
            gap: '1.25rem'
          }}>
            {CERTIFICATES.map((cert, cIdx) => (
              <div
                key={cIdx}
                onClick={() => setSelectedCert(cert)}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: cert.badge ? '2.5px solid var(--color-blue)' : '2px solid #191919',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: cert.badge ? '5px 5px 0 var(--color-blue)' : '4px 4px 0 #191919',
                  transition: 'all 0.2s ease',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translate(-2px, -2px)';
                  e.currentTarget.style.boxShadow = cert.badge ? '7px 7px 0 var(--color-blue)' : '6px 6px 0 #191919';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = cert.badge ? '5px 5px 0 var(--color-blue)' : '4px 4px 0 #191919';
                }}
              >
                {cert.badge && (
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    backgroundColor: 'var(--color-yellow)',
                    color: '#191919',
                    border: '1.5px solid #191919',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    fontWeight: '800',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-pill)',
                    zIndex: 2,
                    boxShadow: '2px 2px 0 #191919'
                  }}>
                    ★ {cert.badge}
                  </div>
                )}
                <div style={{ height: '160px', overflow: 'hidden', backgroundColor: 'var(--bg-cream-darker)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={cert.img} alt={cert.title} style={{ width: '100%', height: '100%', objectFit: cert.badge ? 'contain' : 'cover', padding: cert.badge ? '6px' : '0' }} />
                </div>
                <div style={{ padding: '0.85rem' }}>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: '800', color: '#191919' }}>
                    {cert.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-blue)', fontWeight: '700', marginTop: '2px' }}>
                    {cert.issuer}
                  </div>
                  {cert.date && (
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-muted)', marginTop: '2px' }}>
                      Conferred: {cert.date}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(25, 25, 25, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 100000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(0.75rem, 3vw, 2rem)'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '800px',
              width: '100%',
              backgroundColor: '#FFFFFF',
              border: '3px solid #191919',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              boxShadow: '10px 10px 0 #191919'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 1.5rem',
              borderBottom: '2px solid #191919',
              backgroundColor: 'var(--color-yellow)'
            }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#191919', fontSize: '0.9rem' }}>
                  {selectedCert.title}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#191919', opacity: 0.85 }}>
                  {selectedCert.issuer} {selectedCert.date ? `• ${selectedCert.date}` : ''}
                </div>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                style={{ fontWeight: '800', color: '#191919', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)' }}
              >
                ✕ CLOSE
              </button>
            </div>
            <div style={{ padding: '1rem', display: 'flex', justifyContent: 'center', backgroundColor: 'var(--bg-cream)' }}>
              <img src={selectedCert.img} alt={selectedCert.title} style={{ maxWidth: '100%', maxHeight: '75vh', objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
