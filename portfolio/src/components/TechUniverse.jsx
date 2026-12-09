import React, { useState } from 'react';

export default function TechUniverse() {
  const [activePanel, setActivePanel] = useState(0);

  const panels = [
    {
      id: 'ai',
      num: '01',
      title: 'ARTIFICIAL INTELLIGENCE',
      tag: 'DEEP LEARNING',
      accentColor: '#D9B9FA',
      description: 'Computer Vision, Multi-Exit CNNs, PyTorch, Machine Learning, Model Evaluation',
      skills: ['Computer Vision', '2D CNNs', 'PyTorch', 'Machine Learning', 'Model Evaluation'],
      bgIllustration: (
        <svg viewBox="0 0 200 400" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="120" r="60" stroke="#171717" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="100" cy="120" r="30" fill="#D9B9FA" stroke="#171717" strokeWidth="2.5" />
          <path d="M100 60V180M40 120H160" stroke="#171717" strokeWidth="2" />
          <rect x="70" y="240" width="60" height="80" rx="6" fill="#F0B83D" stroke="#171717" strokeWidth="2.5" />
          <path d="M85 270L115 290M115 270L85 290" stroke="#171717" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'software',
      num: '02',
      title: 'SOFTWARE ENGINEERING',
      tag: 'FULL-STACK APPS',
      accentColor: '#F0B83D',
      description: 'React, JavaScript, Node.js, Express, FastAPI, Scalable REST APIs',
      skills: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
      bgIllustration: (
        <svg viewBox="0 0 200 400" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="80" width="120" height="90" rx="8" fill="#171717" stroke="#171717" strokeWidth="2" />
          <rect x="50" y="90" width="100" height="70" rx="4" fill="#F6F3DE" />
          <path d="M60 110L72 125L60 140M80 140H100" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="100" cy="280" r="45" fill="#D9B9FA" stroke="#171717" strokeWidth="2.5" />
          <path d="M80 280H120M100 260V300" stroke="#171717" strokeWidth="3" />
        </svg>
      )
    },
    {
      id: 'iot',
      num: '03',
      title: 'IoT & EMBEDDED SYSTEMS',
      tag: 'PHYSICAL SILICON',
      accentColor: '#D9B9FA',
      description: 'ESP32, ESP32-CAM, Arduino, Raspberry Pi, GPIO, PWM, UART, I2C, SPI, Edge AI',
      skills: ['ESP32', 'ESP32-CAM', 'Raspberry Pi', 'UART / I2C / SPI', 'Sensor Telemetry', 'Edge AI'],
      bgIllustration: (
        <svg viewBox="0 0 200 400" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="50" y="100" width="100" height="130" rx="6" fill="#171717" stroke="#171717" strokeWidth="2" />
          <rect x="70" y="125" width="60" height="50" rx="3" fill="#D9B9FA" />
          <rect x="75" y="190" width="50" height="25" rx="2" fill="#F0B83D" />
          <circle cx="60" cy="280" r="14" fill="#F0B83D" stroke="#171717" strokeWidth="2" />
          <circle cx="100" cy="300" r="18" fill="#D9B9FA" stroke="#171717" strokeWidth="2" />
          <circle cx="140" cy="275" r="12" fill="#F6F3DE" stroke="#171717" strokeWidth="2" />
        </svg>
      )
    },
    {
      id: 'dsa',
      num: '04',
      title: 'COMPUTING & ALGORITHMS',
      tag: 'COMPLEXITY RIGOR',
      accentColor: '#F0B83D',
      description: 'C++, Data Structures, Algorithms, Problem Solving, Competitive Programming',
      skills: ['C++', 'Data Structures', 'Graph Algorithms', 'Dynamic Programming', 'Competitive Programming'],
      bgIllustration: (
        <svg viewBox="0 0 200 400" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,70 150,160 50,160" fill="#F0B83D" stroke="#171717" strokeWidth="2.5" />
          <circle cx="100" cy="120" r="12" fill="#171717" />
          <rect x="45" y="220" width="110" height="30" rx="4" fill="#D9B9FA" stroke="#171717" strokeWidth="2" />
          <rect x="45" y="260" width="110" height="30" rx="4" fill="#F6F3DE" stroke="#171717" strokeWidth="2" />
          <rect x="45" y="300" width="110" height="30" rx="4" fill="#171717" stroke="#171717" strokeWidth="2" />
        </svg>
      )
    },
    {
      id: 'tools',
      num: '05',
      title: 'DATA & DEV TOOLS',
      tag: 'INFRASTRUCTURE',
      accentColor: '#D9B9FA',
      description: 'Python, MongoDB, Git, GitHub, Linux Shell, Cloudinary',
      skills: ['Python', 'MongoDB', 'Git / GitHub', 'Linux Shell', 'Cloudinary CDN'],
      bgIllustration: (
        <svg viewBox="0 0 200 400" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="90" width="120" height="100" rx="6" fill="#F6F3DE" stroke="#171717" strokeWidth="2.5" />
          <line x1="40" y1="120" x2="160" y2="120" stroke="#171717" strokeWidth="2" />
          <circle cx="55" cy="105" r="4" fill="#171717" />
          <circle cx="70" cy="105" r="4" fill="#D9B9FA" />
          <circle cx="85" cy="105" r="4" fill="#F0B83D" />
          <circle cx="100" cy="270" r="45" fill="#F0B83D" stroke="#171717" strokeWidth="2.5" />
          <rect x="85" y="255" width="30" height="30" rx="3" fill="#171717" />
        </svg>
      )
    }
  ];

  return (
    <section id="tech-universe" className="section-black" style={{ borderTop: '2px solid var(--color-black)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="editorial-tag" style={{ backgroundColor: 'var(--color-yellow)', borderColor: '#000' }}>
          [ 02 // TECHNICAL ECOSYSTEM ]
        </div>

        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <h2 className="editorial-title" style={{ color: '#F6F3DE' }}>
            Different tools.<br />
            <span className="editorial-italic" style={{ color: 'var(--color-lavender)' }}>One curious mind.</span>
          </h2>
          <p className="editorial-sub" style={{ color: '#A3A29B' }}>
            Tall engineering panels dividing capabilities across the physical, algorithmic, and machine learning domains.
          </p>
        </div>

        {/* Tall Vertically Arranged Panels */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
          alignItems: 'stretch'
        }}>
          {panels.map((panel, idx) => {
            const isHovered = activePanel === idx;

            return (
              <div
                key={panel.id}
                onMouseEnter={() => setActivePanel(idx)}
                style={{
                  backgroundColor: isHovered ? '#242424' : '#1A1A1A',
                  border: isHovered ? '2px solid var(--color-yellow)' : '1.5px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem 1.5rem',
                  minHeight: '480px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transform: isHovered ? 'translateY(-6px)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.6)' : 'none'
                }}
              >
                {/* Background Editorial Illustration */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: isHovered ? 0.35 : 0.12,
                  pointerEvents: 'none',
                  transition: 'opacity 0.3s ease'
                }}>
                  {panel.bgIllustration}
                </div>

                {/* Top Info */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      color: isHovered ? 'var(--color-yellow)' : '#A3A29B'
                    }}>
                      // {panel.num}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-pill)',
                      backgroundColor: panel.accentColor,
                      color: '#171717',
                      fontWeight: '700'
                    }}>
                      {panel.tag}
                    </span>
                  </div>

                  <h3 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    color: '#F6F3DE',
                    lineHeight: '1.15',
                    marginBottom: '1rem',
                    letterSpacing: '-0.01em'
                  }}>
                    {panel.title}
                  </h3>

                  <p style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.875rem',
                    color: '#C7C5BB',
                    lineHeight: '1.5'
                  }}>
                    {panel.description}
                  </p>
                </div>

                {/* Bottom Skills Pills */}
                <div style={{ position: 'relative', zIndex: 1, marginTop: '2rem' }}>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px'
                  }}>
                    {panel.skills.map((s, sIdx) => (
                      <span
                        key={sIdx}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          backgroundColor: isHovered ? 'rgba(240, 184, 61, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                          color: isHovered ? 'var(--color-yellow)' : '#E0DED4',
                          border: isHovered ? '1px solid var(--color-yellow)' : '1px solid rgba(255, 255, 255, 0.1)',
                          padding: '3px 8px',
                          borderRadius: 'var(--radius-sm)'
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

