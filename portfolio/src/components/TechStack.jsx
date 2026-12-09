import React, { useState } from 'react';
import { TECH_CATEGORIES } from '../data/portfolioData';
import { sound } from '../utils/audio';

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const filterCategories = [
    { id: 'all', label: 'ALL DOMAINS' },
    { id: 'frontend', label: 'FRONTEND' },
    { id: 'backend', label: 'BACKEND & APIS' },
    { id: 'programming', label: 'PROGRAMMING & DSA' },
    { id: 'aiml', label: 'AI & MACHINE LEARNING' },
    { id: 'tools', label: 'DATABASES & TOOLS' },
  ];

  const filteredCategories = activeCategory === 'all'
    ? TECH_CATEGORIES
    : TECH_CATEGORIES.filter(c => c.id === activeCategory);

  const handleFilterClick = (catId) => {
    sound.playClick();
    setActiveCategory(catId);
  };

  return (
    <section id="tech-stack" className="portfolio-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-label">02 // TECHNICAL ARSENAL</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
          <div>
            <h2 className="section-heading" style={{ marginBottom: '0.75rem' }}>
              Interactive Skill <span className="accent">Ecosystem.</span>
            </h2>
            <p className="section-subheading" style={{ marginBottom: 0 }}>
              Engineered across the full compute stack — from bare-metal embedded C++ and high-performance Python ML backends to reactive browser frontends.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {filterCategories.map((f) => (
              <button
                key={f.id}
                onClick={() => handleFilterClick(f.id)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  padding: '7px 14px',
                  borderRadius: '4px',
                  border: activeCategory === f.id ? '1px solid var(--accent-lime)' : '1px solid var(--border-subtle)',
                  backgroundColor: activeCategory === f.id ? 'var(--accent-lime-dim)' : 'rgba(255,255,255,0.02)',
                  color: activeCategory === f.id ? 'var(--accent-lime)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  letterSpacing: '0.04em'
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Clusters Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {filteredCategories.map((category) => (
            <div key={category.id}>
              {/* Category Subtitle Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.25rem',
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: '0.5rem'
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent-lime)' }}>
                  // {category.name.toUpperCase()}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#666C77', fontFamily: 'var(--font-mono)' }}>
                  [{category.skills.length} MODULES]
                </span>
              </div>

              {/* Skills Cards Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '1rem'
              }}>
                {category.skills.map((skill, sIdx) => {
                  const isHovered = hoveredSkill === skill.name;
                  return (
                    <div
                      key={sIdx}
                      onMouseEnter={() => {
                        sound.playHover();
                        setHoveredSkill(skill.name);
                      }}
                      onMouseLeave={() => setHoveredSkill(null)}
                      style={{
                        backgroundColor: isHovered ? '#1E242C' : '#16191D',
                        border: isHovered ? '1px solid var(--accent-lime)' : '1px solid var(--border-subtle)',
                        borderRadius: '6px',
                        padding: '1.25rem',
                        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                        transform: isHovered ? 'translateY(-3px)' : 'none',
                        cursor: 'default',
                        boxShadow: isHovered ? '0 10px 30px rgba(0,0,0,0.4)' : 'none'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          {skill.icon ? (
                            <img
                              src={skill.icon}
                              alt={skill.name}
                              style={{ width: '28px', height: '28px', objectFit: 'contain' }}
                            />
                          ) : (
                            <div style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '4px',
                              backgroundColor: 'rgba(213,255,63,0.1)',
                              border: '1px solid var(--accent-lime-border)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.75rem',
                              color: 'var(--accent-lime)'
                            }}>
                              {skill.name.substring(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: '1rem', color: '#F4F1EA' }}>
                            {skill.name}
                          </div>
                        </div>
                        <span style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.65rem',
                          color: 'var(--accent-lime)',
                          backgroundColor: 'var(--accent-lime-dim)',
                          padding: '2px 6px',
                          borderRadius: '2px'
                        }}>
                          {skill.level}
                        </span>
                      </div>

                      <div style={{
                        fontSize: '0.8125rem',
                        color: isHovered ? 'var(--text-primary)' : 'var(--text-secondary)',
                        fontFamily: 'var(--font-mono)',
                        lineHeight: '1.4'
                      }}>
                        {skill.highlight}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

