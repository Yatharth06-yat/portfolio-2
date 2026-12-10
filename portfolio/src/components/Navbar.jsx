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

  const navLinks = [
    { label: 'ABOUT', href: '#about' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'JOURNEY', href: '#journey' },
    { label: 'CONTACT', href: '#contact' }
  ];

  return (
    <header style={{
      position: 'fixed',
      top: '14px',
      left: 0,
      width: '100%',
      zIndex: 1000,
      pointerEvents: 'none',
      display: 'flex',
      justifyContent: 'center',
      padding: '0 0.75rem'
    }}>
      <div className="nav-pill-shell" style={{
        pointerEvents: 'all',
        backgroundColor: 'var(--color-black)',
        border: '2px solid #191919',
        borderRadius: 'var(--radius-pill)',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'clamp(0.75rem, 2.2vw, 2rem)',
        maxWidth: '100%',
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
            fontSize: '0.82rem',
            fontWeight: '800',
            color: '#FFFDEB',
            textDecoration: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          <span style={{
            display: 'inline-block',
            width: '9px',
            height: '9px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-yellow)',
            flexShrink: 0
          }} />
          <span>YATHARTH.GUPTA</span>
        </a>

        {/* Center: Scaler-style rounded pill links */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {navLinks.map((link) => (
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
                padding: '6px 13px',
                borderRadius: 'var(--radius-pill)',
                transition: 'all 0.2s ease',
                textDecoration: 'none',
                whiteSpace: 'nowrap'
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

        {/* Right: Electric Blue CTA Button (Hidden on very small phones, moved into mobile drawer) */}
        <a
          href="#contact"
          onClick={(e) => scrollTo(e, '#contact')}
          className="nav-cta-desktop"
          style={{
            backgroundColor: 'var(--color-blue)',
            color: '#FFFFFF',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            fontWeight: '800',
            letterSpacing: '0.04em',
            padding: '7px 15px',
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
          aria-expanded={mobileOpen}
          style={{
            display: 'none',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '4px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px 6px',
            minWidth: '30px',
            minHeight: '28px'
          }}
        >
          {mobileOpen ? (
            <span style={{ color: 'var(--color-yellow)', fontSize: '1.1rem', fontWeight: '800', lineHeight: 1 }}>✕</span>
          ) : (
            <>
              <span style={{ display: 'block', width: '20px', height: '2px', backgroundColor: '#FFFDEB' }}></span>
              <span style={{ display: 'block', width: '20px', height: '2px', backgroundColor: '#FFFDEB' }}></span>
              <span style={{ display: 'block', width: '20px', height: '2px', backgroundColor: '#FFFDEB' }}></span>
            </>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div style={{
          position: 'fixed',
          top: '68px',
          left: '12px',
          right: '12px',
          backgroundColor: '#191919',
          border: '2px solid var(--color-lavender)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
          pointerEvents: 'all',
          zIndex: 1001
        }}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              style={{
                color: link.label === 'CONTACT' ? 'var(--color-yellow)' : '#FFFDEB',
                fontFamily: 'var(--font-sans)',
                fontWeight: '700',
                fontSize: '0.95rem',
                letterSpacing: '0.05em',
                padding: '0.65rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(255, 255, 255, 0.04)'
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => scrollTo(e, '#contact')}
            style={{
              marginTop: '0.5rem',
              textAlign: 'center',
              backgroundColor: 'var(--color-blue)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.82rem',
              fontWeight: '800',
              letterSpacing: '0.05em',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-pill)',
              border: '1.5px solid #FFFDEB'
            }}
          >
            LET'S CONNECT →
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
          .nav-pill-shell {
            width: 100%;
            max-width: 680px;
          }
        }
        @media (max-width: 640px) {
          .nav-cta-desktop {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
