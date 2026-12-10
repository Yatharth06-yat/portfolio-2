import React from 'react';
import AlgorithmVisualizer from './interactive/AlgorithmVisualizer';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function CompetitiveProgramming() {
  const handles = [
    {
      platform: 'LeetCode',
      username: 'Yatharth_gupta06',
      url: PERSONAL_INFO.social.leetcode,
      badge: 'DSA & PATTERNS',
      accent: 'var(--color-yellow)',
      stats: '250+ Solved • DP, Trees & Graphs',
      desc: 'Active problem solving in modern C++ spanning Dynamic Programming, Trees, Binary Search, and Graph Theory.'
    },
    {
      platform: 'GitHub',
      username: 'Yatharth06-yat',
      url: PERSONAL_INFO.social.github,
      badge: 'OPEN SOURCE',
      accent: 'var(--color-lavender)',
      stats: 'AIoT & Web Repositories',
      desc: 'Production repositories, AIoT implementations, and algorithmic library architectures.'
    },
    {
      platform: 'Codeforces',
      username: 'Yatharth_gupta',
      url: 'https://codeforces.com',
      badge: 'SPEED & RIGOR',
      accent: 'var(--color-yellow)',
      stats: 'Algorithmic Contest Practice',
      desc: 'Contest participation focusing on asymptotic time bounds and mathematical proofs of correctness.'
    }
  ];

  return (
    <section id="algorithms" className="section-black" style={{ borderTop: '2px solid #191919', padding: 'clamp(3rem, 5vw, 4.25rem) 0' }}>
      <div className="container">
        
        {/* Section Badge */}
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="badge-yellow" style={{ color: '#191919' }}>
            [ 05 // COMPUTATIONAL PROBLEM SOLVING ]
          </span>
        </div>

        {/* Compact Bold Headline */}
        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: '900',
            fontSize: 'clamp(2rem, 4vw, 3.4rem)',
            lineHeight: '1.05',
            letterSpacing: '-0.03em',
            color: '#FFFDEB',
            marginBottom: '0.85rem'
          }}>
            THINK. CODE.{' '}
            <span className="serif-italic" style={{ color: 'var(--color-lavender)' }}>
              FIGURE IT OUT.
            </span>
          </h2>
          <p style={{ fontSize: '0.98rem', color: '#B2B0A6', lineHeight: '1.55', maxWidth: '620px' }}>
            Competitive programming rigor in modern C++. Applying asymptotic runtime bounds (O(log N), O(V+E)) to solve challenging computational puzzles.
          </p>
        </div>

        {/* Compact Interactive Binary Search Tool */}
        <div style={{
          backgroundColor: '#222222',
          border: '2px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 'var(--radius-lg)',
          padding: 'clamp(1rem, 2vw, 1.5rem)',
          boxShadow: '6px 6px 0 #FFFDEB',
          marginBottom: '2.5rem'
        }}>
          <AlgorithmVisualizer />
        </div>

        {/* Compact Profile Links Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: '1.25rem'
        }}>
          {handles.map((h, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#222222',
                border: '2px solid rgba(255, 255, 255, 0.15)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem 1.4rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-lavender)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: '800',
                    fontSize: '1.25rem',
                    color: '#FFFDEB'
                  }}>
                    {h.platform}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.62rem',
                    fontWeight: '800',
                    backgroundColor: h.accent,
                    color: '#191919',
                    padding: '2px 7px',
                    borderRadius: 'var(--radius-pill)'
                  }}>
                    {h.badge}
                  </span>
                </div>

                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  color: 'var(--color-yellow)',
                  marginBottom: '0.35rem'
                }}>
                  @{h.username}
                </div>

                {h.stats && (
                  <div style={{
                    display: 'inline-block',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: '700',
                    color: 'var(--color-lavender)',
                    marginBottom: '0.65rem'
                  }}>
                    ★ {h.stats}
                  </div>
                )}

                <p style={{
                  fontSize: '0.85rem',
                  color: '#B2B0A6',
                  lineHeight: '1.5',
                  marginBottom: '1.25rem'
                }}>
                  {h.desc}
                </p>
              </div>

              <a
                href={h.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
                style={{
                  width: '100%',
                  textAlign: 'center',
                  backgroundColor: 'var(--color-lavender)',
                  color: '#191919',
                  border: '1.5px solid #191919',
                  padding: '0.55rem 1rem',
                  fontSize: '0.75rem',
                  fontWeight: '800'
                }}
              >
                OPEN PROFILE ↗
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
