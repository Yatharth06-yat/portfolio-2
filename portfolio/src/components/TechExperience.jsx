import React, { useState } from 'react';
import { TECH_EXPERIENCE_DOMAINS } from '../data/portfolioData';
import TechWorkspaceScene from './3d/TechWorkspaceScene';
import { sound } from '../utils/audio';

export default function TechExperience() {
  const [activeDomainId, setActiveDomainId] = useState('software-engineering');

  const activeDomain = TECH_EXPERIENCE_DOMAINS.find(d => d.id === activeDomainId) || TECH_EXPERIENCE_DOMAINS[0];

  const handleSelect = (id) => {
    sound.playClick();
    setActiveDomainId(id);
  };

  return (
    <section id="workspace" className="portfolio-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-label">07 // METHODOLOGY & ARCHITECTURE</div>
        <div style={{ maxWidth: '850px', marginBottom: '3.5rem' }}>
          <h2 className="section-heading">
            Experience with <span className="accent">Technology.</span>
          </h2>
          <p className="section-subheading" style={{ marginBottom: 0 }}>
            An interactive 3D computational workspace demonstrating the synthesis between algorithmic logic, deep learning experimentation, and full-stack software architecture.
          </p>
        </div>

        {/* 3D Scene + Deep Dive Panel */}
        <div className="editorial-grid-2" style={{ alignItems: 'center', gap: '3rem' }}>
          {/* Left: 3D Connected Nodes Constellation */}
          <div style={{
            backgroundColor: '#121519',
            border: '1px solid var(--border-medium)',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            position: 'relative'
          }}>
            <TechWorkspaceScene
              onSelectDomain={handleSelect}
              activeDomainId={activeDomainId}
            />

            {/* Quick Domain Switcher Pills Under 3D Canvas */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
              padding: '12px',
              backgroundColor: '#0F1215',
              borderTop: '1px solid var(--border-subtle)'
            }}>
              {TECH_EXPERIENCE_DOMAINS.map(d => (
                <button
                  key={d.id}
                  onClick={() => handleSelect(d.id)}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    padding: '5px 10px',
                    borderRadius: '3px',
                    border: activeDomainId === d.id ? '1px solid var(--accent-lime)' : '1px solid var(--border-subtle)',
                    backgroundColor: activeDomainId === d.id ? 'var(--accent-lime-dim)' : 'transparent',
                    color: activeDomainId === d.id ? 'var(--accent-lime)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {d.title}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Selected Domain Architectural Insight Panel */}
          <div>
            <div style={{
              backgroundColor: '#16191D',
              border: '1px solid var(--border-medium)',
              borderRadius: '8px',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span className="editorial-badge">
                  <span className="editorial-badge-dot"></span>
                  {activeDomain.tag}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#8E9298' }}>
                  ACTIVE THOUGHT NODE
                </span>
              </div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                color: 'var(--text-primary)',
                marginBottom: '0.75rem'
              }}>
                {activeDomain.title}
              </h3>

              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.65', marginBottom: '1.75rem' }}>
                {activeDomain.summary}
              </p>

              {/* Core Tenets */}
              <div style={{ marginBottom: '1.75rem' }}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--accent-lime)',
                  letterSpacing: '0.08em',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase'
                }}>
                  ENGINEERING PRINCIPLES:
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {activeDomain.bullets.map((b, bIdx) => (
                    <li key={bIdx} style={{ display: 'flex', alignItems: 'baseline', gap: '8px', fontSize: '0.875rem', color: '#D2D7DF' }}>
                      <span style={{ color: 'var(--accent-lime)' }}>▸</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Code Spec Snippet */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: '#8E9298',
                  marginBottom: '6px'
                }}>
                  <span>SYNTACTIC SPECIFICATION:</span>
                  <span>IMMUTABLE PATTERN</span>
                </div>
                <pre style={{
                  backgroundColor: '#0D0F11',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  padding: '1rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#A6E22E',
                  overflowX: 'auto',
                  lineHeight: '1.5'
                }}>
                  <code>{activeDomain.codeSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

