import React, { useState } from 'react';
import { FEATURED_PROJECTS } from '../data/portfolioData';

export default function ProjectShowcase() {
  const [activeVideo, setActiveVideo] = useState(null);

  // Card background palettes matching Scaler × Flow design system
  const CARD_THEMES = {
    'terranex': {
      bg: '#FFFDEB',
      accent: 'var(--color-yellow)',
      border: '#191919',
      badgeBg: 'var(--color-yellow)',
      badgeColor: '#191919',
      tagColor: 'var(--color-blue)',
      baseRotate: '-1.8deg'
    },
    'emergency-ambulance': {
      bg: '#E8CFFF',
      accent: 'var(--color-blue)',
      border: '#191919',
      badgeBg: 'var(--color-blue)',
      badgeColor: '#FFFFFF',
      tagColor: '#191919',
      baseRotate: '1.6deg'
    },
    'swachhmap': {
      bg: '#FFD76A',
      accent: '#191919',
      border: '#191919',
      badgeBg: '#191919',
      badgeColor: '#FFFDEB',
      tagColor: '#191919',
      baseRotate: '-1.4deg'
    },
    'greenedge-har': {
      bg: '#FFFFFF',
      accent: 'var(--color-lavender)',
      border: '#191919',
      badgeBg: 'var(--color-lavender)',
      badgeColor: '#191919',
      tagColor: 'var(--color-blue)',
      baseRotate: '2.0deg'
    }
  };

  // Repeat for continuous seamless left-to-right looping in a single line
  const singleLineCards = [
    ...FEATURED_PROJECTS,
    ...FEATURED_PROJECTS,
    ...FEATURED_PROJECTS,
    ...FEATURED_PROJECTS
  ];

  const renderProjectCard = (proj, index) => {
    const theme = CARD_THEMES[proj.id] || CARD_THEMES['terranex'];
    const rotateAngle = theme.baseRotate;

    return (
      <div
        key={`${proj.id}-${index}`}
        className="editorial-project-card"
        style={{
          width: 'clamp(275px, 80vw, 365px)',
          flexShrink: 0,
          backgroundColor: theme.bg,
          color: '#191919',
          border: `2.5px solid ${theme.border}`,
          borderRadius: 'var(--radius-lg)',
          padding: 'clamp(1rem, 2.5vw, 1.2rem)',
          boxShadow: '6px 6px 0px #000000',
          transform: `rotate(${rotateAngle})`,
          transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease, z-index 0.25s ease',
          position: 'relative',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.03) rotate(0deg)';
          e.currentTarget.style.boxShadow = '10px 10px 0px #000000';
          e.currentTarget.style.zIndex = '50';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = `rotate(${rotateAngle})`;
          e.currentTarget.style.boxShadow = '6px 6px 0px #000000';
          e.currentTarget.style.zIndex = '1';
        }}
      >
        {/* Card Header Strip */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.85rem',
          gap: '8px'
        }}>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            fontWeight: '800',
            color: theme.tagColor,
            letterSpacing: '0.04em',
            textTransform: 'uppercase'
          }}>
            // {proj.num} {proj.subtitle.split('|')[0].trim()}
          </span>

          {proj.award && (
            <span style={{
              backgroundColor: theme.badgeBg,
              color: theme.badgeColor,
              border: '1.5px solid #191919',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              fontWeight: '800',
              padding: '2px 7px',
              borderRadius: 'var(--radius-pill)',
              whiteSpace: 'nowrap',
              boxShadow: '2px 2px 0 #191919'
            }}>
              {proj.award}
            </span>
          )}
        </div>

        {/* Project Screenshot / Visual Frame */}
        <div style={{
          height: '155px',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          border: '2px solid #191919',
          backgroundColor: '#191919',
          position: 'relative',
          marginBottom: '0.85rem'
        }}>
          <img
            src={proj.image}
            alt={proj.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />

          {/* Quick Demo Video Button Overlay */}
          {proj.video && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveVideo({ src: proj.video, title: proj.title });
              }}
              style={{
                position: 'absolute',
                bottom: '8px',
                right: '8px',
                backgroundColor: 'var(--color-yellow)',
                color: '#191919',
                border: '1.5px solid #191919',
                borderRadius: 'var(--radius-pill)',
                padding: '4px 10px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                fontWeight: '800',
                boxShadow: '2px 2px 0 #191919',
                cursor: 'pointer'
              }}
            >
              ▶ DEMO
            </button>
          )}
        </div>

        {/* Project Title */}
        <h3 style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: '900',
          fontSize: '1.18rem',
          lineHeight: '1.2',
          letterSpacing: '-0.02em',
          marginBottom: '0.45rem',
          color: '#191919'
        }}>
          {proj.title}
        </h3>

        {/* Short Concise Description */}
        <p style={{
          fontSize: '0.82rem',
          lineHeight: '1.45',
          color: '#333330',
          marginBottom: '0.85rem',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {proj.description}
        </p>

        {/* Main Technology Tags */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '4px',
          marginBottom: '0.95rem'
        }}>
          {proj.tech.slice(0, 4).map((t, tIdx) => (
            <span
              key={tIdx}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.62rem',
                fontWeight: '700',
                backgroundColor: '#191919',
                color: '#FFFDEB',
                padding: '2px 6px',
                borderRadius: '4px',
                border: '1px solid #191919'
              }}
            >
              {t}
            </span>
          ))}
          {proj.tech.length > 4 && (
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              fontWeight: '700',
              color: '#191919',
              padding: '2px 4px'
            }}>
              +{proj.tech.length - 4}
            </span>
          )}
        </div>

        {/* Card Footer: View Project Link */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1.5px solid rgba(25, 25, 25, 0.2)',
          paddingTop: '0.65rem'
        }}>
          <a
            href={proj.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: '800',
              color: '#191919',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              textDecoration: 'underline'
            }}
          >
            VIEW CODEBASE ↗
          </a>

          {proj.video && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveVideo({ src: proj.video, title: proj.title });
              }}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                fontWeight: '800',
                color: 'var(--color-blue)',
                cursor: 'pointer'
              }}
            >
              WATCH DEMO ▶
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="project-stage-dark">
      <div className="container" style={{ marginBottom: '2.5rem' }}>
        
        {/* Section Badge */}
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="badge-yellow" style={{ color: '#191919' }}>
            [ 03 // FEATURED ENGINEERING SYSTEMS ]
          </span>
        </div>

        {/* Section Heading */}
        <div style={{ maxWidth: '850px' }}>
          <h2 style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: '900',
            fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
            lineHeight: '1.02',
            letterSpacing: '-0.03em',
            color: '#FFFDEB',
            marginBottom: '0.85rem'
          }}>
            Things engineered<br />
            <span className="serif-italic" style={{ color: 'var(--color-lavender)' }}>
              for the physical world.
            </span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#B2B0A6', lineHeight: '1.6', maxWidth: '640px' }}>
            Animated floating showcase inspired by the reference editorial motion. Hover over any project card to inspect, explore architecture, and watch video demonstrations.
          </p>
        </div>

      </div>

      {/* ========================================================
          ANIMATED FLOATING CARDS STAGE — SINGLE LINE (LEFT TO RIGHT)
          Smooth continuous fluid motion in one horizontal lane
      ======================================================== */}
      <div style={{ position: 'relative', width: '100%', overflow: 'hidden', padding: '1rem 0 1.5rem 0' }}>
        
        {/* Single Line Moving Track (Speed: 34s, Left-to-Right) */}
        <div className="project-lane-fast">
          {singleLineCards.map((proj, idx) => renderProjectCard(proj, idx))}
        </div>

      </div>

      {/* Video Demonstration Modal */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(25, 25, 25, 0.9)',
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
              maxWidth: '850px',
              width: '100%',
              backgroundColor: '#191919',
              border: '3px solid var(--color-yellow)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              boxShadow: '8px 8px 0 #FFFDEB'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px',
              padding: '0.85rem 1.1rem',
              borderBottom: '2px solid rgba(255,255,255,0.1)',
              color: '#FFFDEB',
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.72rem, 2.5vw, 0.85rem)'
            }}>
              <span>{activeVideo.title} — Video Demonstration</span>
              <button
                onClick={() => setActiveVideo(null)}
                style={{
                  backgroundColor: 'var(--color-yellow)',
                  color: '#191919',
                  border: '1px solid #191919',
                  padding: '3px 10px',
                  borderRadius: 'var(--radius-pill)',
                  fontWeight: '800',
                  cursor: 'pointer'
                }}
              >
                ✕ CLOSE
              </button>
            </div>
            <video src={activeVideo.src} controls autoPlay style={{ width: '100%', maxHeight: '70vh', display: 'block' }} />
          </div>
        </div>
      )}
    </section>
  );
}
