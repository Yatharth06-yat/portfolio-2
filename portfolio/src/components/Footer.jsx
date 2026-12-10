import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      backgroundColor: '#111111',
      color: '#FFFDEB',
      borderTop: '2px solid rgba(255, 255, 255, 0.12)',
      position: 'relative',
      overflow: 'hidden'
    }}>

      {/* ========================================================
          EDITORIAL HERO CLOSING STATEMENT
      ======================================================== */}
      <div style={{
        padding: 'clamp(4rem, 7vw, 6.5rem) 0 clamp(2.5rem, 5vw, 4rem)',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(232, 207, 255, 0.08) 0%, transparent 75%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          
          {/* Subtle Tag */}
          <div style={{ marginBottom: '1.25rem' }}>
            <span style={{
              display: 'inline-block',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: '800',
              letterSpacing: '0.12em',
              color: 'var(--color-yellow)',
              border: '1.5px solid var(--color-yellow)',
              padding: '3px 12px',
              borderRadius: 'var(--radius-pill)',
              textTransform: 'uppercase'
            }}>
              [ 08 // COLLABORATE & BUILD ]
            </span>
          </div>

          {/* Requested Exact Closing Headline */}
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: '900',
            fontSize: 'clamp(2.4rem, 6.5vw, 5.5rem)',
            lineHeight: '1.05',
            letterSpacing: '-0.035em',
            color: '#FFFDEB',
            maxWidth: '1000px',
            margin: '0 auto 1.5rem auto'
          }}>
            YOU HAVE AN IDEA.<br />
            <span className="serif-italic" style={{ color: 'var(--color-lavender)' }}>
              I LOVE BUILDING IT
            </span>
            <span style={{ color: 'var(--color-blue)' }}>.</span>
          </h2>

          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: '#B5B3A7',
            maxWidth: '620px',
            margin: '0 auto 2.25rem auto',
            lineHeight: '1.6'
          }}>
            Whether it's embedded intelligence, edge machine learning, or creative web engineering — let's turn complex systems into elegant reality.
          </p>

          {/* Action CTAs */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="btn-cta-blue"
              style={{ padding: '0.75rem 1.8rem', fontSize: '0.85rem' }}
            >
              <span>EMAIL DIRECTLY →</span>
            </a>

            <a
              href={PERSONAL_INFO.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-outline"
              style={{
                backgroundColor: 'var(--color-lavender)',
                color: '#191919',
                border: '2px solid #191919',
                padding: '0.75rem 1.6rem',
                fontSize: '0.82rem',
                fontWeight: '700'
              }}
            >
              📄 VIEW RESUME
            </a>

            <button
              onClick={scrollToTop}
              className="btn-pill-outline"
              style={{
                backgroundColor: '#242424',
                color: '#FFFDEB',
                border: '1.5px solid rgba(255, 255, 255, 0.25)',
                padding: '0.75rem 1.4rem',
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              Back to Top ↑
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================
          STANDARD FOOTER LINKS & COLOPHON
      ======================================================== */}
      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '5.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          {/* Identity */}
          <div>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: '900',
              fontSize: '1.6rem',
              color: '#FFFDEB',
              marginBottom: '0.75rem'
            }}>
              YATHARTH GUPTA<span style={{ color: 'var(--color-blue)' }}>.</span>
            </div>
            <p style={{ fontSize: '0.92rem', color: '#B2B0A6', lineHeight: '1.6' }}>
              IT-IoT Undergraduate, Machine Learning Specialist, and Creative Software Engineer.
            </p>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-lavender)', marginTop: '0.75rem' }}>
              Madhav Institute of Technology & Science, Gwalior
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-yellow)', letterSpacing: '0.08em', marginBottom: '1rem', fontWeight: '700' }}>
              SITE INDEX
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.875rem' }}>
              <li><a href="#about" style={{ color: '#D4D2C9' }}>01 // About Yatharth</a></li>
              <li><a href="#skills" style={{ color: '#D4D2C9' }}>02 // Technical Taxonomy</a></li>
              <li><a href="#projects" style={{ color: '#D4D2C9' }}>03 // Featured Projects</a></li>
              <li><a href="#experience" style={{ color: '#D4D2C9' }}>04 // Milestones & Awards</a></li>
              <li><a href="#algorithms" style={{ color: '#D4D2C9' }}>05 // Algorithms & DSA</a></li>
              <li><a href="#journey" style={{ color: '#D4D2C9' }}>06 // Engineering Journey</a></li>
              <li><a href="#contact" style={{ color: '#D4D2C9' }}>07 // Initiate Transmission</a></li>
            </ul>
          </div>

          {/* Design System & Identity */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-yellow)', letterSpacing: '0.08em', marginBottom: '1rem', fontWeight: '700' }}>
              CREDENTIALS & SOCIAL
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '5px 12px',
                  backgroundColor: '#242424',
                  color: '#FFFDEB',
                  border: '1.5px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  textDecoration: 'none'
                }}
              >
                <FaGithub size={12} /> GitHub
              </a>
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '5px 12px',
                  backgroundColor: 'var(--color-blue)',
                  color: '#FFFDEB',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  textDecoration: 'none'
                }}
              >
                <FaLinkedin size={12} /> LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '5px 12px',
                  backgroundColor: 'var(--color-yellow)',
                  color: '#191919',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  textDecoration: 'none',
                  fontWeight: '700'
                }}
              >
                <SiLeetcode size={12} /> LeetCode
              </a>
            </div>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#B2B0A6', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div>THEME: Scaler × Flow Creative Editorial</div>
              <div>TYPOGRAPHY: Space Grotesk + Inter</div>
              <div>LOCATION: Gwalior, MP, India</div>
            </div>
          </div>

          {/* Colophon & Signature */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-yellow)', letterSpacing: '0.08em', marginBottom: '1rem', fontWeight: '700' }}>
              CLOSING SIGNATURE
            </div>
            <div style={{
              backgroundColor: '#1E1E1E',
              border: '1.5px solid rgba(255, 255, 255, 0.15)',
              borderRadius: 'var(--radius-md)',
              padding: '1.1rem 1.2rem'
            }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontWeight: '900',
                fontSize: '0.78rem',
                letterSpacing: '0.08em',
                color: 'var(--color-lavender)',
                marginBottom: '0.5rem'
              }}>
                BUILD. EXPERIMENT. ENGINEER. REPEAT.
              </div>
              <p style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: '#8E8D85',
                lineHeight: '1.5',
                margin: 0
              }}>
                Available for internships, technical collaborations, and ambitious software & AI builds.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: '#888880'
        }}>
          <div>
            © 2026 Yatharth Gupta. Scaler × Flow Creative Edition.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--color-yellow)' }}>ACADEMIC BENCHMARK: CGPA 8.02 / 10</span>
            <span>COHORT: 2024–2028</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
