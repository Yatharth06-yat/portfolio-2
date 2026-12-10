import React, { useState } from 'react';

export default function SkillsLandscape() {
  const [activeArea, setActiveArea] = useState(0);

  const landscapes = [
    {
      num: '01',
      title: 'AI & MACHINE LEARNING',
      tag: 'DEEP LEARNING & CV',
      color: 'var(--color-lavender)',
      description: 'Training lightweight neural networks, multi-exit architectures, and computer vision models for edge inference.',
      skills: ['Python', 'PyTorch', '2D CNNs', 'Computer Vision', 'TensorFlow/Keras', 'Scikit-learn', 'Model Evaluation'],
      diagram: (
        <svg viewBox="0 0 240 180" width="100%" height="160" fill="none">
          {/* Neural Architecture Flow */}
          <rect x="20" y="30" width="45" height="120" rx="6" fill="#191919" stroke="#191919" strokeWidth="2" />
          <text x="42" y="95" fontFamily="monospace" fontSize="10" fill="#FFFDEB" transform="rotate(-90 42 95)" textAnchor="middle">INPUT TENSORS</text>
          
          <path d="M65 60H100M65 90H100M65 120H100" stroke="#191919" strokeWidth="2" strokeDasharray="3 3" />
          
          <rect x="100" y="45" width="50" height="90" rx="6" fill="#FFD76A" stroke="#191919" strokeWidth="2" />
          <text x="125" y="95" fontFamily="monospace" fontSize="9" fill="#191919" textAnchor="middle" fontWeight="bold">CONV2D</text>

          <path d="M150 70H185M150 110H185" stroke="#191919" strokeWidth="2" />
          
          <rect x="185" y="60" width="40" height="60" rx="6" fill="#E8CFFF" stroke="#191919" strokeWidth="2" />
          <text x="205" y="95" fontFamily="monospace" fontSize="10" fill="#191919" textAnchor="middle" fontWeight="bold">SOFTMAX</text>
        </svg>
      )
    },
    {
      num: '02',
      title: 'SOFTWARE ENGINEERING',
      tag: 'FULL-STACK APPS',
      color: 'var(--color-yellow)',
      description: 'Designing end-to-end web architectures, reactive client components, and low-latency microservices.',
      skills: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Cloudinary CDN'],
      diagram: (
        <svg viewBox="0 0 240 180" width="100%" height="160" fill="none">
          {/* React to API to Database Pipeline */}
          <rect x="20" y="40" width="55" height="100" rx="8" fill="#E8CFFF" stroke="#191919" strokeWidth="2" />
          <circle cx="47" cy="70" r="14" stroke="#191919" strokeWidth="2" fill="#2455DB" />
          <text x="47" y="115" fontFamily="monospace" fontSize="9" fill="#191919" textAnchor="middle" fontWeight="bold">REACT UI</text>

          <path d="M75 90H110" stroke="#191919" strokeWidth="3" markerEnd="url(#arrow)" />
          
          <rect x="110" y="40" width="55" height="100" rx="8" fill="#191919" stroke="#191919" strokeWidth="2" />
          <text x="137" y="85" fontFamily="monospace" fontSize="9" fill="#FFD76A" textAnchor="middle" fontWeight="bold">FASTAPI</text>
          <text x="137" y="105" fontFamily="monospace" fontSize="9" fill="#FFFDEB" textAnchor="middle">&amp; NODE</text>

          <path d="M165 90H195" stroke="#191919" strokeWidth="3" />
          
          <cylinder cx="210" cy="90" r="15" fill="#FFD76A" stroke="#191919" />
          <rect x="195" y="55" width="30" height="70" rx="4" fill="#FFD76A" stroke="#191919" strokeWidth="2" />
          <text x="210" y="95" fontFamily="monospace" fontSize="8" fill="#191919" textAnchor="middle" fontWeight="bold">MONGODB</text>
        </svg>
      )
    },
    {
      num: '03',
      title: 'IoT & EMBEDDED SYSTEMS',
      tag: 'PHYSICAL SILICON',
      color: 'var(--color-lavender)',
      description: 'Interfacing microcontrollers with analog/digital sensor clusters, camera modules, and wireless telemetry.',
      skills: ['ESP32', 'ESP32-CAM', 'Arduino', 'Raspberry Pi', 'GPIO / PWM', 'UART / I2C / SPI', 'Sensor Interfacing', 'Edge Computing'],
      diagram: (
        <svg viewBox="0 0 240 180" width="100%" height="160" fill="none">
          {/* MCU + Bus Diagram */}
          <rect x="40" y="50" width="100" height="80" rx="6" fill="#191919" stroke="#191919" strokeWidth="2" />
          <rect x="65" y="65" width="50" height="50" rx="4" fill="#E8CFFF" stroke="#191919" strokeWidth="1.5" />
          <text x="90" y="94" fontFamily="monospace" fontSize="9" fill="#191919" textAnchor="middle" fontWeight="bold">ESP32</text>
          
          {/* Pins */}
          <circle cx="25" cy="70" r="6" fill="#FFD76A" stroke="#191919" strokeWidth="2" />
          <circle cx="25" cy="110" r="6" fill="#FFD76A" stroke="#191919" strokeWidth="2" />
          <line x1="31" y1="70" x2="40" y2="70" stroke="#191919" strokeWidth="2" />
          <line x1="31" y1="110" x2="40" y2="110" stroke="#191919" strokeWidth="2" />

          {/* Wi-Fi Radiation Waves */}
          <path d="M155 75C165 85 165 95 155 105" stroke="#2455DB" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M165 65C180 80 180 100 165 115" stroke="#2455DB" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M175 55C195 75 195 105 175 125" stroke="#2455DB" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    },
    {
      num: '04',
      title: 'COMPUTING & ALGORITHMS',
      tag: 'COMPLEXITY & PROOF',
      color: 'var(--color-yellow)',
      description: 'Competitive programming rigor, asymptotic runtime optimization, Bit manipulation, Graph traversals, and DP.',
      skills: ['C++', 'Data Structures & Algorithms', 'Competitive Programming', 'Git / GitHub', 'MongoDB', 'Linux Shell'],
      diagram: (
        <svg viewBox="0 0 240 180" width="100%" height="160" fill="none">
          {/* Graph Nodes & Binary Search Divider */}
          <circle cx="50" cy="50" r="14" fill="#FFD76A" stroke="#191919" strokeWidth="2" />
          <text x="50" y="54" fontFamily="monospace" fontSize="10" fill="#191919" textAnchor="middle" fontWeight="bold">u</text>

          <circle cx="120" cy="40" r="14" fill="#E8CFFF" stroke="#191919" strokeWidth="2" />
          <text x="120" y="44" fontFamily="monospace" fontSize="10" fill="#191919" textAnchor="middle" fontWeight="bold">v</text>

          <circle cx="90" cy="120" r="14" fill="#2455DB" stroke="#191919" strokeWidth="2" />
          <text x="90" y="124" fontFamily="monospace" fontSize="10" fill="#FFFDEB" textAnchor="middle" fontWeight="bold">w</text>

          <line x1="62" y1="50" x2="106" y2="42" stroke="#191919" strokeWidth="2" />
          <line x1="57" y1="62" x2="83" y2="108" stroke="#191919" strokeWidth="2" />
          <line x1="113" y1="52" x2="97" y2="108" stroke="#191919" strokeWidth="2" />

          {/* O(log N) Badge */}
          <rect x="150" y="70" width="75" height="40" rx="6" fill="#191919" stroke="#191919" strokeWidth="2" />
          <text x="187" y="94" fontFamily="monospace" fontSize="11" fill="#FFD76A" textAnchor="middle" fontWeight="bold">O(log N)</text>
        </svg>
      )
    }
  ];

  return (
    <section id="skills" className="section-cream" style={{ borderTop: '2px solid #191919' }}>
      <div className="container">
        
        {/* Section Label Badge */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span className="badge-yellow">
            [ 02 // TECHNICAL TAXONOMY ]
          </span>
        </div>

        <div style={{ maxWidth: '850px', marginBottom: '3.5rem' }}>
          <h2 className="flow-heading">
            Four pillars of<br />
            <span className="serif-italic" style={{ color: 'var(--color-blue)' }}>
              engineering capability.
            </span>
          </h2>
          <p className="flow-sub">
            Bridging hardware sensors, algorithm complexities, machine learning inference, and distributed full-stack platforms.
          </p>
        </div>

        {/* 4 Large Interactive Landscape Blocks */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
          gap: 'clamp(1rem, 2.5vw, 1.5rem)'
        }}>
          {landscapes.map((area, idx) => {
            const isHovered = activeArea === idx;

            return (
              <div
                key={area.num}
                onMouseEnter={() => setActiveArea(idx)}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: isHovered ? '2.5px solid var(--color-blue)' : '2px solid #191919',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'clamp(1.25rem, 3vw, 2rem) clamp(1.1rem, 2.5vw, 1.75rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: isHovered ? '8px 8px 0px #191919' : '5px 5px 0px #191919',
                  transform: isHovered ? 'translateY(-4px)' : 'none',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: 'pointer',
                  position: 'relative'
                }}
              >
                {/* Header: Area Number & Tag */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.25rem',
                      fontWeight: '800',
                      color: isHovered ? 'var(--color-blue)' : '#191919'
                    }}>
                      // {area.num}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      fontWeight: '700',
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-pill)',
                      backgroundColor: area.color,
                      color: '#191919',
                      border: '1px solid #191919'
                    }}>
                      {area.tag}
                    </span>
                  </div>

                  <h3 style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: '800',
                    fontSize: '1.35rem',
                    color: '#191919',
                    lineHeight: '1.15',
                    marginBottom: '0.75rem'
                  }}>
                    {area.title}
                  </h3>

                  <p style={{
                    fontSize: '0.925rem',
                    color: 'var(--color-muted)',
                    lineHeight: '1.5',
                    marginBottom: '1.25rem'
                  }}>
                    {area.description}
                  </p>

                  {/* Flat Diagram Graphic */}
                  <div style={{
                    backgroundColor: 'var(--bg-cream)',
                    border: '1.5px solid #191919',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.75rem',
                    marginBottom: '1.5rem',
                    boxShadow: '3px 3px 0 #191919'
                  }}>
                    {area.diagram}
                  </div>
                </div>

                {/* Floating Skill Badges */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px'
                }}>
                  {area.skills.map((s, sIdx) => (
                    <span
                      key={sIdx}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        fontWeight: '600',
                        backgroundColor: '#191919',
                        color: '#FFFDEB',
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid #191919'
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

