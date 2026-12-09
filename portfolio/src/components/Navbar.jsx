import React, { useState } from 'react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(id);
    if (el) {
      const offset = 70;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header style={{
      position: 'fixed',
      top: '16px',
      left: 0,
      width: '100%',
      zIndex: 1000,
      pointerEvents: 'none',
      display: 'flex',
      justifyContent: 'center',
      padding: '0 1rem'
    }}>
      <div style={{
        pointerEvents: 'all',
        backgroundColor: 'var(--color-black)',
        border: '2px solid #191919',
        borderRadius: 'var(--radius-pill)',
        padding: '8px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 'clamp(1rem, 2.5vw, 2.2rem)',
        boxShadow: '0 10px 30px rgba(25, 25, 25, 0.3)'
      }}>
        {/* Left: Brand Monogram */}
        <a
          href="#home"
          onClick={(e) => scrollTo(e, '#home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            fontWeight: '800',
            color: '#FFFDEB',
            textDecoration: 'none'
          }}
        >
          <span style={{
            display: 'inline-block',
            width: '9px',
            height: '9px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-yellow)'
          }} />
          <span>YATHARTH.GUPTA</span>
        </a>

        {/* Center: Scaler-style rounded pill links */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {[
            { label: 'ABOUT', href: '#about' },
            { label: 'PROJECTS', href: '#projects' },
            { label: 'SKILLS', href: '#skills' },
            { label: 'JOURNEY', href: '#journey' },
            { label: 'CONTACT', href: '#contact' }
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.78rem',
                fontWeight: '700',
                letterSpacing: '0.06em',
                color: '#FFFDEB',
                padding: '6px 14px',
                borderRadius: 'var(--radius-pill)',
                transition: 'all 0.2s ease',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-lavender)';
                e.currentTarget.style.color = '#191919';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#FFFDEB';
                e.currentTarget.style.transform = 'none';
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Electric Blue CTA Button */}
        <a
          href="#contact"
          onClick={(e) => scrollTo(e, '#contact')}
          style={{
            backgroundColor: 'var(--color-blue)',
            color: '#FFFFFF',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            fontWeight: '800',
            letterSpacing: '0.04em',
            padding: '7px 16px',
            borderRadius: 'var(--radius-pill)',
            border: '1.5px solid #191919',
            boxShadow: '2px 2px 0px #191919',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-yellow)';
            e.currentTarget.style.color = '#191919';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-blue)';
            e.currentTarget.style.color = '#FFFFFF';
            e.currentTarget.style.transform = 'none';
          }}
        >
          LET'S CONNECT →
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-toggle"
          aria-label="Toggle Navigation"
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '4px',
            background: 'none',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          <span style={{ display: 'block', width: '20px', height: '2px', backgroundColor: '#FFFDEB' }}></span>
          <span style={{ display: 'block', width: '20px', height: '2px', backgroundColor: '#FFFDEB' }}></span>
          <span style={{ display: 'block', width: '20px', height: '2px', backgroundColor: '#FFFDEB' }}></span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div style={{
          position: 'fixed',
          top: '72px',
          left: '16px',
          right: '16px',
          backgroundColor: '#191919',
          border: '2px solid #191919',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
          pointerEvents: 'all'
        }}>
          <a href="#about" onClick={(e) => scrollTo(e, '#about')} style={{ color: '#FFFDEB', fontWeight: '700', fontSize: '1rem' }}>ABOUT</a>
          <a href="#projects" onClick={(e) => scrollTo(e, '#projects')} style={{ color: '#FFFDEB', fontWeight: '700', fontSize: '1rem' }}>PROJECTS</a>
          <a href="#skills" onClick={(e) => scrollTo(e, '#skills')} style={{ color: '#FFFDEB', fontWeight: '700', fontSize: '1rem' }}>SKILLS</a>
          <a href="#journey" onClick={(e) => scrollTo(e, '#journey')} style={{ color: '#FFFDEB', fontWeight: '700', fontSize: '1rem' }}>JOURNEY</a>
          <a href="#contact" onClick={(e) => scrollTo(e, '#contact')} style={{ color: 'var(--color-yellow)', fontWeight: '700', fontSize: '1rem' }}>CONTACT</a>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
