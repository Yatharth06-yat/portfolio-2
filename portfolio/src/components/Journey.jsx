import React from 'react';

export default function Journey() {
  const chapters = [
    {
      year: '2024',
      phase: 'STAGE 01',
      title: 'First Silicon & C++ Compilations',
      desc: 'Matriculated at MITS Gwalior in IT-IoT. Soldered initial microcontrollers, grasped memory addresses, and built fundamental data structures in C++ (Academic CGPA: 8.02).',
      badge: 'FOUNDATION',
      color: 'var(--color-yellow)'
    },
    {
      year: '2025',
      phase: 'STAGE 02',
      title: 'Full-Stack Architecture & DSA',
      desc: 'Moved beyond console applications into reactive React.js frontends, scalable Node/FastAPI backends, and hundreds of LeetCode algorithmic problem patterns.',
      badge: 'SCALE & WEB',
      color: 'var(--color-lavender)'
    },
    {
      year: '2026',
      phase: 'STAGE 03',
      title: 'AIoT Breakthroughs & Industry Internship',
      desc: 'Built TERRANEX rescue rover (Best Project Award), selected among Top 100 in Tata Innovate out of 7,000+ teams, became Hacksagon Finalist, and joined Alfido Tech as a Data Science Intern.',
      badge: 'PROJECT HONORS',
      color: 'var(--color-yellow)'
    },
    {
      year: '2027–2028',
      phase: 'STAGE 04',
      title: 'Edge AI Research & Capstone',
      desc: 'Advancing research in lightweight multi-exit convolutional neural networks, quantization for constrained edge silicon, and authoring our B.Tech undergraduate thesis.',
      badge: 'UPCOMING HORIZON',
      color: 'var(--color-lavender)'
    }
  ];

  return (
    <section id="journey" className="section-cream" style={{ borderTop: '2px solid #191919' }}>
      <div className="container">
        
        {/* Section Badge */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span className="badge-lavender">
            [ 06 // THE UNFILTERED CHRONICLE ]
          </span>
        </div>

        <div style={{ maxWidth: '850px', marginBottom: '3.5rem' }}>
          <h2 className="flow-heading">
            Still figuring out.<br />
            <span className="serif-italic" style={{ color: 'var(--color-blue)' }}>
              Still building.
            </span>
          </h2>
          <p className="flow-sub">
            A chronological timeline connecting undergraduate coursework, hackathon all-nighters, model benchmarks, and hardware debugging.
          </p>
        </div>

        {/* Horizontal Flowing Cards with Dotted Connection Line */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: '1.5rem'
        }}>
          {chapters.map((ch, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#FFFFFF',
                border: '2.5px solid #191919',
                borderRadius: 'var(--radius-lg)',
                padding: 'clamp(1.25rem, 3vw, 2rem) clamp(1.15rem, 3vw, 1.75rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '6px 6px 0px #191919',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-3px, -3px)';
                e.currentTarget.style.boxShadow = '8px 8px 0px #191919';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '6px 6px 0px #191919';
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.6rem',
                    fontWeight: '800',
                    color: '#191919'
                  }}>
                    {ch.year}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: '800',
                    backgroundColor: ch.color,
                    border: '1.5px solid #191919',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-pill)',
                    color: '#191919'
                  }}>
                    {ch.badge}
                  </span>
                </div>

                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: '700',
                  color: 'var(--color-blue)',
                  marginBottom: '0.4rem'
                }}>
                  {ch.phase}
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: '800',
                  fontSize: '1.25rem',
                  color: '#191919',
                  lineHeight: '1.2',
                  marginBottom: '1rem'
                }}>
                  {ch.title}
                </h3>

                <p style={{
                  fontSize: '0.95rem',
                  color: 'var(--color-muted)',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  {ch.desc}
                </p>
              </div>

              {/* Hand-drawn scribble tag */}
              <div style={{
                borderTop: '2px dashed #191919',
                paddingTop: '0.85rem',
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '1rem',
                color: 'var(--color-blue)'
              }}>
                ✎ Verified Engineering Epoch
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
