import React from 'react';

export default function DiagonalRibbons() {
  const marqueeItems = [
    'AI & MACHINE LEARNING',
    'BUILDING INTELLIGENT SYSTEMS',
    'IOT & EMBEDDED ENGINEERING',
    'SOFTWARE DEVELOPMENT',
    'COMPETITIVE PROGRAMMING',
    'BUILD · BREAK · EXPERIMENT · REPEAT'
  ];

  // Repeat for seamless marquee
  const repeatedText = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <section style={{
      position: 'relative',
      padding: 'clamp(2.5rem, 5vw, 4rem) 0',
      overflow: 'hidden',
      backgroundColor: 'var(--bg-cream)',
      margin: 'clamp(0.75rem, 2vw, 2rem) 0'
    }}>
      {/* Container to hold intersecting ribbons */}
      <div style={{ position: 'relative', width: '100%', minHeight: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* Ribbon 1: Lavender Band (Rotated -3deg, moving left) */}
        <div style={{
          position: 'absolute',
          width: '115%',
          left: '-7%',
          backgroundColor: 'var(--color-lavender)',
          color: 'var(--color-black)',
          borderTop: '2px solid #191919',
          borderBottom: '2px solid #191919',
          padding: '16px 0',
          transform: 'rotate(-3deg)',
          boxShadow: '0 8px 24px rgba(25, 25, 25, 0.12)',
          zIndex: 1,
          overflow: 'hidden'
        }}>
          <div className="marquee-track-left">
            {repeatedText.map((item, idx) => (
              <span key={idx} style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontWeight: '700',
                fontSize: '1rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '0 24px',
                whiteSpace: 'nowrap'
              }}>
                <span>{item}</span>
                <span style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-blue)',
                  marginLeft: '24px'
                }} />
              </span>
            ))}
          </div>
        </div>

        {/* Ribbon 2: Black Band (Rotated +2deg, moving right, overlapping Ribbon 1) */}
        <div style={{
          position: 'absolute',
          width: '115%',
          left: '-7%',
          backgroundColor: 'var(--color-black)',
          color: 'var(--bg-cream)',
          borderTop: '2px solid #191919',
          borderBottom: '2px solid #191919',
          padding: '16px 0',
          transform: 'rotate(2deg)',
          boxShadow: '0 12px 30px rgba(25, 25, 25, 0.25)',
          zIndex: 2,
          overflow: 'hidden'
        }}>
          <div className="marquee-track-right">
            {repeatedText.map((item, idx) => (
              <span key={idx} style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontFamily: 'var(--font-sans)',
                fontWeight: '800',
                fontSize: '1.05rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '0 24px',
                whiteSpace: 'nowrap'
              }}>
                <span>{item}</span>
                <span style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-yellow)',
                  marginLeft: '24px'
                }} />
              </span>
            ))}
          </div>
        </div>

        {/* Circular Rotating Badge at the Intersection */}
        <div style={{
          position: 'relative',
          zIndex: 10,
          width: 'clamp(108px, 24vw, 136px)',
          height: 'clamp(108px, 24vw, 136px)',
          borderRadius: '50%',
          backgroundColor: '#FFFDEB',
          border: '3px solid #191919',
          boxShadow: '5px 5px 0 #191919',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'transform 0.3s ease'
        }}>
          {/* Rotating Circular Text SVG */}
          <div className="spin-slow" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <svg viewBox="0 0 160 160" width="100%" height="100%">
              <path
                id="circlePath"
                d="M 80, 80 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
                fill="none"
              />
              <text fontSize="10.8" fontWeight="800" fontFamily="var(--font-mono)" letterSpacing="0.14em" fill="#191919">
                <textPath href="#circlePath" startOffset="0%">
                  FREE TO EXPLORE · BUILT TO CREATE · ENGINEER TO SOLVE ·
                </textPath>
              </text>
            </svg>
          </div>

          {/* Central Fixed Star Icon */}
          <div style={{
            width: 'clamp(36px, 8vw, 46px)',
            height: 'clamp(36px, 8vw, 46px)',
            borderRadius: '50%',
            backgroundColor: 'var(--color-yellow)',
            border: '2px solid #191919',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
            boxShadow: '2px 2px 0 #191919'
          }}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="#191919">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}

