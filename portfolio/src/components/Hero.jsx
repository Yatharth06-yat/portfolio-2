import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="dotted-bg" style={{
      position: 'relative',
      minHeight: '92vh',
      backgroundColor: 'var(--bg-cream)',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '6.5rem',
      paddingBottom: '3.5rem',
      overflow: 'hidden'
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        
        {/* Top Technical Metadata Capsule */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <span className="badge-lavender">
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'var(--color-blue)' }} />
            AVAILABLE FOR OPPORTUNITIES
          </span>
          <span className="badge-yellow">
            MITS GWALIOR · 2024–2028 · CGPA 8.02
          </span>
        </div>

        {/* 2-Column Editorial Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: 'clamp(2rem, 4vw, 4rem)',
          alignItems: 'center'
        }}>
          {/* Left Column: Monumental Mixed Typography */}
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              fontWeight: '700',
              color: 'var(--color-blue)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '0.75rem'
            }}>
              // YATHARTH GUPTA — PORTFOLIO 2026
            </div>

            <h1 style={{
              fontSize: 'clamp(2.75rem, 6.2vw, 5.5rem)',
              fontWeight: '900',
              lineHeight: '0.98',
              letterSpacing: '-0.035em',
              color: 'var(--color-black)',
              marginBottom: '1.5rem'
            }}>
              ENGINEERING<br />
              IDEAS INTO<br />
              <span className="serif-italic" style={{ color: 'var(--color-blue)' }}>
                INTELLIGENT
              </span><br />
              REALITY<span style={{ color: 'var(--color-yellow)' }}>.</span>
            </h1>

            {/* Role & Description */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.95rem',
                fontWeight: '700',
                color: 'var(--color-black)',
                marginBottom: '0.5rem'
              }}>
                IT-IoT Undergraduate | AI/ML | Software Engineering | IoT
              </div>
              <p style={{
                fontSize: '1.15rem',
                color: 'var(--color-muted)',
                lineHeight: '1.6',
                maxWidth: '540px'
              }}>
                Transforming ideas into intelligent systems through code, data, and experimentation. Exploring the space where algorithms meet real-world hardware.
              </p>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <button onClick={() => scrollTo('#projects')} className="btn-cta-blue">
                <span>EXPLORE MY WORK</span>
                <span style={{ fontSize: '1rem' }}>↓</span>
              </button>

              <button onClick={() => scrollTo('#contact')} className="btn-pill-outline">
                <span>LET'S CONNECT</span>
                <span style={{ fontSize: '1rem' }}>→</span>
              </button>
            </div>
          </div>

          {/* Right Column: Scaler-style Flat Composition (Abstract Circuit + Badges + Illustration) */}
          <div style={{ position: 'relative', width: '100%', minHeight: '440px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            
            {/* SVG Abstract Circuit & Coordinate Graphic */}
            <svg viewBox="0 0 420 420" width="100%" height="100%" style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
              {/* Circuit Grid lines */}
              <line x1="40" y1="210" x2="380" y2="210" stroke="#191919" strokeWidth="2" strokeDasharray="6 4" />
              <line x1="210" y1="40" x2="210" y2="380" stroke="#191919" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="210" cy="210" r="160" stroke="#191919" strokeWidth="2" strokeDasharray="8 6" fill="none" opacity="0.4" />
              <circle cx="210" cy="210" r="90" stroke="#191919" strokeWidth="2" fill="none" />
              
              {/* Nodes */}
              <circle cx="210" cy="50" r="6" fill="#2455DB" stroke="#191919" strokeWidth="2" />
              <circle cx="370" cy="210" r="6" fill="#FFD76A" stroke="#191919" strokeWidth="2" />
              <circle cx="210" cy="370" r="6" fill="#E8CFFF" stroke="#191919" strokeWidth="2" />
              <circle cx="50" cy="210" r="6" fill="#2455DB" stroke="#191919" strokeWidth="2" />
            </svg>

            {/* Central Identity Card (Lavender + Ink Border + Photo) */}
            <div style={{
              position: 'relative',
              zIndex: 3,
              backgroundColor: '#FFFFFF',
              border: '2.5px solid #191919',
              borderRadius: 'var(--radius-lg)',
              padding: '1.5rem',
              boxShadow: '8px 8px 0px #191919',
              maxWidth: '320px',
              width: '100%'
            }}>
              {/* Photo */}
              <div style={{
                position: 'relative',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '2px solid #191919',
                backgroundColor: 'var(--color-lavender)',
                marginBottom: '1rem',
                aspectRatio: '1 / 1'
              }}>
                <img
                  src={PERSONAL_INFO.photo}
                  alt={PERSONAL_INFO.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  backgroundColor: 'var(--color-yellow)',
                  color: '#191919',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  fontWeight: '800',
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-pill)',
                  border: '1.5px solid #191919'
                }}>
                  BUILDER // YG
                </span>
              </div>

              <div style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: '800',
                fontSize: '1.25rem',
                color: '#191919',
                lineHeight: '1.1'
              }}>
                Yatharth Gupta
              </div>

              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--color-blue)',
                fontWeight: '700',
                marginTop: '4px'
              }}>
                MITS Gwalior · IT-IoT
              </div>
            </div>

            {/* Floating Flat Tag 1: Neural Nets */}
            <div style={{
              position: 'absolute',
              top: '15px',
              left: '10px',
              zIndex: 4,
              backgroundColor: 'var(--color-yellow)',
              border: '2px solid #191919',
              borderRadius: 'var(--radius-pill)',
              padding: '8px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: '800',
              boxShadow: '4px 4px 0 #191919',
              transform: 'rotate(-4deg)'
            }}>
              ⚡ MULTI-EXIT CNN
            </div>

            {/* Floating Flat Tag 2: TERRANEX Rover */}
            <div style={{
              position: 'absolute',
              bottom: '20px',
              right: '0px',
              zIndex: 4,
              backgroundColor: 'var(--color-lavender)',
              border: '2px solid #191919',
              borderRadius: 'var(--radius-pill)',
              padding: '8px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: '800',
              boxShadow: '4px 4px 0 #191919',
              transform: 'rotate(5deg)'
            }}>
              🏆 TERRANEX ROVER
            </div>

            {/* Floating Flat Tag 3: C++ & DSA */}
            <div style={{
              position: 'absolute',
              bottom: '10px',
              left: '-10px',
              zIndex: 4,
              backgroundColor: '#191919',
              color: '#FFFDEB',
              border: '2px solid #191919',
              borderRadius: 'var(--radius-pill)',
              padding: '8px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: '700',
              boxShadow: '4px 4px 0 var(--color-blue)',
              transform: 'rotate(-2deg)'
            }}>
              &lt;/&gt; C++ / DSA / O(log N)
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
