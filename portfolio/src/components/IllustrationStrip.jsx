import React from 'react';

export default function IllustrationStrip() {
  const characters = [
    {
      role: 'UNDERGRADUATE & BUILDER',
      label: 'Learning & Architecting',
      icon: (
        <svg viewBox="0 0 160 160" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Head & Body */}
          <circle cx="80" cy="50" r="22" stroke="#171717" strokeWidth="3" fill="#F6F3DE" />
          {/* Glasses */}
          <rect x="68" y="44" width="10" height="8" rx="2" stroke="#171717" strokeWidth="2.5" fill="#D9B9FA" />
          <rect x="82" y="44" width="10" height="8" rx="2" stroke="#171717" strokeWidth="2.5" fill="#D9B9FA" />
          <path d="M78 48H82" stroke="#171717" strokeWidth="2" />
          {/* Torso */}
          <path d="M50 115C50 92 62 82 80 82C98 82 110 92 110 115" stroke="#171717" strokeWidth="3" fill="#F0B83D" />
          {/* Laptop */}
          <path d="M60 120L100 120L108 135H52L60 120Z" stroke="#171717" strokeWidth="2.5" fill="#171717" />
          <rect x="64" y="105" width="32" height="18" rx="2" stroke="#171717" strokeWidth="2.5" fill="#D9B9FA" />
          <path d="M72 114L88 114" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      role: 'ALGORITHMIC PROBLEM SOLVER',
      label: 'C++ & Complexity',
      icon: (
        <svg viewBox="0 0 160 160" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="80" cy="48" r="22" stroke="#171717" strokeWidth="3" fill="#F6F3DE" />
          {/* Thought bubble with code */}
          <rect x="105" y="20" width="45" height="28" rx="6" stroke="#171717" strokeWidth="2.5" fill="#D9B9FA" />
          <text x="112" y="38" fontFamily="monospace" fontSize="11" fill="#171717" fontWeight="bold">O(logN)</text>
          {/* Torso */}
          <path d="M48 115C48 90 62 80 80 80C98 80 112 90 112 115" stroke="#171717" strokeWidth="3" fill="#F6F3DE" />
          {/* Hands holding whiteboard */}
          <rect x="52" y="105" width="56" height="35" rx="4" stroke="#171717" strokeWidth="2.5" fill="#FFFFFF" />
          <path d="M60 115H100M60 125H88" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      role: 'HARDWARE & CIRCUIT EXPERIMENTER',
      label: 'Sensors & Soldering',
      icon: (
        <svg viewBox="0 0 160 160" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="80" cy="50" r="22" stroke="#171717" strokeWidth="3" fill="#F6F3DE" />
          {/* Safety Visor */}
          <path d="M62 46H98" stroke="#F0B83D" strokeWidth="5" strokeLinecap="round" />
          {/* Torso */}
          <path d="M50 115C50 92 62 82 80 82C98 82 110 92 110 115" stroke="#171717" strokeWidth="3" fill="#D9B9FA" />
          {/* Circuit Breadboard */}
          <rect x="55" y="108" width="50" height="30" rx="3" stroke="#171717" strokeWidth="2.5" fill="#171717" />
          <circle cx="68" cy="120" r="3" fill="#F0B83D" />
          <circle cx="80" cy="120" r="3" fill="#D9B9FA" />
          <circle cx="92" cy="120" r="3" fill="#F0B83D" />
          <path d="M68 126H92" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
      )
    },
    {
      role: 'MACHINE LEARNING RESEARCHER',
      label: 'Deep Neural Networks',
      icon: (
        <svg viewBox="0 0 160 160" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="80" cy="50" r="22" stroke="#171717" strokeWidth="3" fill="#F6F3DE" />
          {/* Neural Graph Halo */}
          <circle cx="50" cy="30" r="5" stroke="#171717" strokeWidth="2" fill="#D9B9FA" />
          <circle cx="80" cy="18" r="5" stroke="#171717" strokeWidth="2" fill="#F0B83D" />
          <circle cx="110" cy="30" r="5" stroke="#171717" strokeWidth="2" fill="#D9B9FA" />
          <path d="M55 30H75M85 20L105 30" stroke="#171717" strokeWidth="1.5" />
          {/* Torso */}
          <path d="M50 115C50 92 62 82 80 82C98 82 110 92 110 115" stroke="#171717" strokeWidth="3" fill="#F6F3DE" />
          {/* PyTorch Tensor symbol */}
          <rect x="66" y="102" width="28" height="32" rx="3" stroke="#171717" strokeWidth="2.5" fill="#F0B83D" />
          <path d="M72 112L88 124M88 112L72 124" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      role: 'AUTONOMOUS ROVER ARCHITECT',
      label: 'TERRANEX Digital Twin',
      icon: (
        <svg viewBox="0 0 160 160" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="80" cy="46" r="20" stroke="#171717" strokeWidth="3" fill="#F6F3DE" />
          {/* Hard Hat */}
          <path d="M60 40C60 28 70 24 80 24C90 24 100 28 100 40H60Z" stroke="#171717" strokeWidth="2.5" fill="#F0B83D" />
          {/* Torso */}
          <path d="M52 108C52 86 64 78 80 78C96 78 108 86 108 108" stroke="#171717" strokeWidth="3" fill="#171717" />
          {/* Rover in hand */}
          <rect x="58" y="108" width="44" height="22" rx="4" stroke="#171717" strokeWidth="2.5" fill="#D9B9FA" />
          <circle cx="68" cy="132" r="6" stroke="#171717" strokeWidth="2.5" fill="#171717" />
          <circle cx="92" cy="132" r="6" stroke="#171717" strokeWidth="2.5" fill="#171717" />
        </svg>
      )
    },
    {
      role: 'FULL-STACK SOFTWARE ENGINEER',
      label: 'React, Node, Cloud',
      icon: (
        <svg viewBox="0 0 160 160" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="80" cy="50" r="22" stroke="#171717" strokeWidth="3" fill="#F6F3DE" />
          <path d="M50 115C50 92 62 82 80 82C98 82 110 92 110 115" stroke="#171717" strokeWidth="3" fill="#D9B9FA" />
          {/* Dual Monitor Setup */}
          <rect x="42" y="102" width="34" height="24" rx="3" stroke="#171717" strokeWidth="2" fill="#FFFFFF" />
          <rect x="84" y="102" width="34" height="24" rx="3" stroke="#171717" strokeWidth="2" fill="#171717" />
          <path d="M88 110H110M88 116H104" stroke="#F0B83D" strokeWidth="1.5" />
        </svg>
      )
    }
  ];

  return (
    <section style={{
      backgroundColor: '#FAF8EB',
      borderTop: '2px solid #171717',
      borderBottom: '2px solid #171717',
      padding: '2.5rem 0',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div className="container" style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--color-black)',
            fontWeight: '600',
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}>
            [ ENGINEERING PERSONA // CREATIVE ROLES ]
          </span>
          <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1rem', color: 'var(--color-muted-gray)' }}>
            Curiosity, converted into code.
          </span>
        </div>
      </div>

      {/* Horizontal Strip */}
      <div style={{
        display: 'flex',
        gap: 'clamp(1rem, 2.5vw, 2rem)',
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        scrollSnapType: 'x proximity',
        paddingLeft: 'max(1rem, calc((100vw - var(--site-max-width)) / 2))',
        paddingRight: '1rem',
        paddingBottom: '1rem',
        scrollbarWidth: 'none'
      }}>
        {characters.map((char, idx) => (
          <div
            key={idx}
            style={{
              flex: '0 0 clamp(185px, 58vw, 220px)',
              scrollSnapAlign: 'start',
              backgroundColor: '#FFFFFF',
              border: '2px solid #171717',
              borderRadius: 'var(--radius-md)',
              padding: 'clamp(1.1rem, 2.5vw, 1.5rem) 0.9rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              boxShadow: '4px 4px 0 #171717',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '6px 6px 0 #171717';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = '4px 4px 0 #171717';
            }}
          >
            <div style={{ marginBottom: '0.75rem' }}>
              {char.icon}
            </div>
            <div style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: '700',
              fontSize: '0.8rem',
              color: 'var(--color-black)',
              letterSpacing: '0.04em',
              lineHeight: '1.3',
              marginBottom: '4px'
            }}>
              {char.role}
            </div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: 'var(--color-muted-gray)'
            }}>
              {char.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

