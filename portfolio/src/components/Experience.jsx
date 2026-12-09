import React, { useState } from 'react';
import { EXPERIENCE_ACHIEVEMENTS, CERTIFICATES } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { FaTimes } from 'react-icons/fa';

export default function Experience() {
  const [selectedCert, setSelectedCert] = useState(null);

  const openCert = (cert) => {
    sound.playClick();
    setSelectedCert(cert);
  };

  const closeCert = () => {
    sound.playClick();
    setSelectedCert(null);
  };

  return (
    <section id="experience" className="portfolio-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-label">05 // TRACK RECORD & RECOGNITION</div>
        <div style={{ maxWidth: '800px', marginBottom: '4rem' }}>
          <h2 className="section-heading">
            Experience & <span className="accent">Achievements.</span>
          </h2>
          <p className="section-subheading" style={{ marginBottom: 0 }}>
            Verifiable industry internship experience, national hackathon recognitions, and competitive project awards.
          </p>
        </div>

        {/* Vertical Editorial Timeline */}
        <div style={{
          position: 'relative',
          paddingLeft: 'clamp(1rem, 3vw, 2.5rem)',
          borderLeft: '1px solid var(--border-medium)',
          display: 'flex',
          flexDirection: 'column',
          gap: '3rem',
          marginBottom: '5rem'
        }}>
          {EXPERIENCE_ACHIEVEMENTS.map((item, idx) => (
            <div
              key={idx}
              style={{
                position: 'relative',
                backgroundColor: '#16191D',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: 'clamp(1.25rem, 3vw, 2rem)',
                transition: 'border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                sound.playHover();
                e.currentTarget.style.borderColor = 'var(--accent-lime-border)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              {/* Timeline Marker Dot */}
              <div style={{
                position: 'absolute',
                left: 'calc(-1 * clamp(1rem, 3vw, 2.5rem) - 7px)',
                top: '28px',
                width: '13px',
                height: '13px',
                borderRadius: '50%',
                backgroundColor: item.badge.includes('Award') || item.badge.includes('Current') ? 'var(--accent-lime)' : '#2A303A',
                border: '2px solid #111315',
                boxShadow: item.badge.includes('Award') ? '0 0 10px var(--accent-lime)' : 'none'
              }}></div>

              {/* Header Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--accent-lime)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase'
                  }}>
                    {item.period} // {item.location}
                  </span>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.4rem',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                    marginTop: '2px'
                  }}>
                    {item.role}
                  </h3>
                  <div style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary)',
                    fontWeight: '500'
                  }}>
                    {item.organization}
                  </div>
                </div>

                <span className="editorial-badge">
                  {item.badge}
                </span>
              </div>

              {/* Description */}
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1rem' }}>
                {item.description}
              </p>

              {/* Bullet points */}
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {item.bullets.map((b, bIdx) => (
                  <li key={bIdx} style={{ display: 'flex', alignItems: 'baseline', gap: '8px', fontSize: '0.85rem', color: '#C8CDD5' }}>
                    <span style={{ color: 'var(--accent-lime)' }}>▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certificate Gallery Grid */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="section-label" style={{ marginBottom: '0.5rem' }}>// VERIFIED CREDENTIALS</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--text-primary)' }}>
                Certifications & Accreditations
              </h3>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#8E9298' }}>
              [{CERTIFICATES.length} VERIFIED BADGES]
            </span>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '1.25rem'
          }}>
            {CERTIFICATES.map((cert, cIdx) => (
              <div
                key={cIdx}
                onClick={() => openCert(cert)}
                style={{
                  backgroundColor: '#16191D',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  sound.playHover();
                  e.currentTarget.style.borderColor = 'var(--accent-lime)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <div style={{ height: '170px', overflow: 'hidden', backgroundColor: '#0D0F11', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    src={cert.img}
                    alt={cert.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1rem' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                    {cert.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-lime)', marginTop: '2px' }}>
                    {cert.issuer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          onClick={closeCert}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(16px)',
            zIndex: 100000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '840px',
              width: '100%',
              backgroundColor: '#16191D',
              border: '1px solid var(--border-medium)',
              borderRadius: '8px',
              overflow: 'hidden'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 1.5rem',
              borderBottom: '1px solid var(--border-subtle)'
            }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: '600', color: '#F4F1EA' }}>
                {selectedCert.title}
              </span>
              <button onClick={closeCert} style={{ color: '#8E9298', padding: '4px' }}>
                <FaTimes size={18} />
              </button>
            </div>
            <div style={{ padding: '1rem', backgroundColor: '#0E1012', display: 'flex', justifyContent: 'center' }}>
              <img
                src={selectedCert.img}
                alt={selectedCert.title}
                style={{ maxWidth: '100%', maxHeight: '75vh', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

