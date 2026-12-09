import React, { useState } from 'react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import TerranexTunnelScene from './3d/TerranexTunnelScene';
import MultiExitVisualizer from './interactive/MultiExitVisualizer';
import { sound } from '../utils/audio';
import { FaGithub, FaPlay, FaTimes } from 'react-icons/fa';

export default function Projects() {
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [expandedDetails, setExpandedDetails] = useState({ terranex: true });

  const toggleExpand = (id) => {
    sound.playClick();
    setExpandedDetails(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const openVideo = (videoSrc, title) => {
    sound.playClick();
    setActiveVideoModal({ src: videoSrc, title });
  };

  const closeVideo = () => {
    sound.playClick();
    setActiveVideoModal(null);
  };

  return (
    <section id="projects" className="portfolio-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-label">04 // ARCHITECTURAL SHOWCASES</div>
        <div style={{ maxWidth: '800px', marginBottom: '4rem' }}>
          <h2 className="section-heading">
            Featured <span className="accent">Projects.</span>
          </h2>
          <p className="section-subheading" style={{ marginBottom: 0 }}>
            Deep-tech engineering spanning embedded autonomous robotics, early-exit neural architectures, and distributed full-stack systems.
          </p>
        </div>

        {/* Project Showcases */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          {FEATURED_PROJECTS.map((proj, idx) => {
            const isExpanded = !!expandedDetails[proj.id];

            return (
              <article
                key={proj.id}
                style={{
                  backgroundColor: '#15181C',
                  border: proj.isAward ? '1px solid var(--accent-lime-border)' : '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
                  position: 'relative'
                }}
              >
                {/* Top Editorial Bar */}
                <div style={{
                  padding: '1.25rem 2rem',
                  backgroundColor: '#111315',
                  borderBottom: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      color: 'var(--accent-lime)'
                    }}>
                      // {proj.num}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontWeight: '700',
                      color: 'var(--text-primary)'
                    }}>
                      {proj.title}
                    </span>
                  </div>

                  {proj.award && (
                    <span className="editorial-badge" style={{ backgroundColor: 'rgba(213,255,63,0.1)' }}>
                      <span className="editorial-badge-dot"></span>
                      {proj.award}
                    </span>
                  )}
                </div>

                {/* Main Content Layout */}
                <div style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
                  <div className="editorial-grid-2" style={{ alignItems: 'flex-start', gap: '2.5rem' }}>
                    {/* Left Column: Visual Showcase (3D or Media) */}
                    <div>
                      {proj.id === 'terranex' ? (
                        <div>
                          <TerranexTunnelScene />
                          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                            {proj.video && (
                              <button
                                onClick={() => openVideo(proj.video, proj.fullTitle)}
                                className="btn-primary"
                                style={{ flex: 1, padding: '0.7rem 1.25rem', fontSize: '0.85rem' }}
                                onMouseEnter={() => sound.playHover()}
                              >
                                <FaPlay size={12} /> Watch Rover Demonstration
                              </button>
                            )}
                          </div>
                        </div>
                      ) : proj.id === 'greenedge-har' ? (
                        <div>
                          <MultiExitVisualizer />
                          {proj.video && (
                            <button
                              onClick={() => openVideo(proj.video, proj.fullTitle)}
                              className="btn-secondary"
                              style={{ width: '100%', marginTop: '1rem', padding: '0.7rem 1.25rem', fontSize: '0.85rem' }}
                              onMouseEnter={() => sound.playHover()}
                            >
                              <FaPlay size={12} /> Play Inference Screen Recording
                            </button>
                          )}
                        </div>
                      ) : (
                        <div>
                          <div style={{
                            position: 'relative',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            backgroundColor: '#0F1215',
                            border: '1px solid var(--border-subtle)',
                            maxHeight: '360px'
                          }}>
                            <img
                              src={proj.image}
                              alt={proj.title}
                              style={{
                                width: '100%',
                                height: 'auto',
                                maxHeight: '360px',
                                objectFit: 'cover',
                                display: 'block'
                              }}
                            />
                            {proj.video && (
                              <button
                                onClick={() => openVideo(proj.video, proj.fullTitle)}
                                style={{
                                  position: 'absolute',
                                  inset: 0,
                                  backgroundColor: 'rgba(17,19,21,0.5)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '8px',
                                  color: 'var(--text-primary)',
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '0.9rem',
                                  backdropFilter: 'blur(3px)',
                                  cursor: 'pointer',
                                  transition: 'background-color 0.2s'
                                }}
                                onMouseEnter={() => sound.playHover()}
                              >
                                <span style={{
                                  width: '48px',
                                  height: '48px',
                                  borderRadius: '50%',
                                  backgroundColor: 'var(--accent-lime)',
                                  color: '#111315',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}>
                                  <FaPlay size={16} />
                                </span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Column: Architectural Narrative */}
                    <div>
                      <div style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        color: 'var(--accent-lime)',
                        letterSpacing: '0.06em',
                        marginBottom: '0.5rem'
                      }}>
                        {proj.subtitle}
                      </div>

                      <h3 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)',
                        lineHeight: '1.2',
                        color: 'var(--text-primary)',
                        marginBottom: '1rem'
                      }}>
                        {proj.fullTitle}
                      </h3>

                      <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.65' }}>
                        {proj.description}
                      </p>

                      {/* Problem & Solution Accordion */}
                      <div style={{
                        backgroundColor: '#101316',
                        borderRadius: '6px',
                        padding: '1.25rem',
                        border: '1px solid var(--border-subtle)',
                        marginBottom: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                      }}>
                        <div>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#8E9298', display: 'block' }}>
                            [ PROBLEM STATEMENT ]
                          </span>
                          <span style={{ fontSize: '0.875rem', color: '#F4F1EA', marginTop: '2px', display: 'block' }}>
                            {proj.problem}
                          </span>
                        </div>
                        <div>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-lime)', display: 'block' }}>
                            [ ARCHITECTURAL SOLUTION ]
                          </span>
                          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '2px', display: 'block' }}>
                            {proj.solution}
                          </span>
                        </div>
                      </div>

                      {/* Key Highlights */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          color: '#8E9298',
                          letterSpacing: '0.08em',
                          marginBottom: '0.75rem'
                        }}>
                          KEY ENGINEERING HIGHLIGHTS:
                        </div>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {proj.highlights.slice(0, isExpanded ? proj.highlights.length : 3).map((hl, hIdx) => (
                            <li key={hIdx} style={{ display: 'flex', alignItems: 'baseline', gap: '8px', fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                              <span style={{ color: 'var(--accent-lime)', fontSize: '0.8rem' }}>▸</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                        {proj.highlights.length > 3 && (
                          <button
                            onClick={() => toggleExpand(proj.id)}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.75rem',
                              color: 'var(--accent-lime)',
                              marginTop: '0.5rem',
                              padding: 0
                            }}
                          >
                            {isExpanded ? '[-] Show Fewer Highlights' : `[+] Show All (${proj.highlights.length}) Highlights`}
                          </button>
                        )}
                      </div>

                      {/* Tech Stack Pills */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.75rem' }}>
                        {proj.tech.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.7rem',
                              color: 'var(--text-secondary)',
                              backgroundColor: 'rgba(255, 255, 255, 0.04)',
                              border: '1px solid var(--border-subtle)',
                              padding: '3px 8px',
                              borderRadius: '3px'
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                          style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}
                          onMouseEnter={() => sound.playHover()}
                        >
                          <FaGithub size={15} /> View Source Code ↗
                        </a>

                        {proj.video && (
                          <button
                            onClick={() => openVideo(proj.video, proj.fullTitle)}
                            className="btn-secondary"
                            style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}
                            onMouseEnter={() => sound.playHover()}
                          >
                            <FaPlay size={12} /> Watch Video Demo
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Video Demo Modal */}
      {activeVideoModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.88)',
          backdropFilter: 'blur(16px)',
          zIndex: 100000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '900px',
            backgroundColor: '#16191D',
            border: '1px solid var(--border-medium)',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 25px 60px rgba(0,0,0,0.8)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 1.5rem',
              borderBottom: '1px solid var(--border-subtle)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              color: 'var(--text-primary)'
            }}>
              <span>{activeVideoModal.title}</span>
              <button
                onClick={closeVideo}
                style={{ color: 'var(--text-secondary)', padding: '4px' }}
                aria-label="Close modal"
              >
                <FaTimes size={18} />
              </button>
            </div>
            <div style={{ position: 'relative', width: '100%', backgroundColor: '#000' }}>
              <video
                src={activeVideoModal.src}
                controls
                autoPlay
                style={{ width: '100%', height: 'auto', maxHeight: '70vh', display: 'block' }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

