import React, { useState } from 'react';
import yatharthPhoto from '../assets/imageee.jpeg';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text =
      `👋 Hi Yatharth!%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Message:* ${formData.message}`;

    const url = `https://wa.me/${PERSONAL_INFO.whatsapp}?text=${text}`;
    window.open(url, '_blank');
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-black" style={{ borderTop: '2px solid #191919', padding: 'clamp(3.5rem, 6vw, 6rem) 0' }}>
      <div className="container">
        
        {/* Section Badge */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span className="badge-yellow" style={{ color: '#191919' }}>
            [ 07 // INITIATE TRANSMISSION ]
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(2.5rem, 5vw, 4.5rem)',
          alignItems: 'center'
        }}>
          {/* Left Column: Bold Headline & Form */}
          <div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: '900',
              fontSize: 'clamp(2.4rem, 4.5vw, 4.2rem)',
              lineHeight: '1.02',
              letterSpacing: '-0.03em',
              color: '#FFFDEB',
              marginBottom: '1.25rem'
            }}>
              LET'S BUILD<br />
              <span className="serif-italic" style={{ color: 'var(--color-lavender)' }}>
                SOMETHING
              </span><br />
              INTERESTING<span style={{ color: 'var(--color-blue)' }}>.</span>
            </h2>

            <p style={{
              fontSize: '1.05rem',
              color: '#B2B0A6',
              lineHeight: '1.6',
              maxWidth: '500px',
              marginBottom: '1.75rem'
            }}>
              "I'm always interested in exploring ideas, building interesting things, and connecting with people who love technology."
            </p>

            {submitted && (
              <div style={{
                backgroundColor: 'var(--color-yellow)',
                color: '#191919',
                border: '2px solid #191919',
                borderRadius: 'var(--radius-sm)',
                padding: '10px 16px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                fontWeight: '700',
                marginBottom: '1.25rem',
                boxShadow: '3px 3px 0 #FFFDEB'
              }}>
                ✓ TRANSMISSION SENT. Opening direct message channel...
              </div>
            )}

            {/* Direct Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '480px' }}>
              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: '700', color: 'var(--color-lavender)', marginBottom: '5px' }}>
                  YOUR NAME *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Alex Turing"
                  style={{
                    width: '100%',
                    backgroundColor: '#242424',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px 14px',
                    color: '#FFFDEB',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--color-blue)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: '700', color: 'var(--color-lavender)', marginBottom: '5px' }}>
                  YOUR EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="alex@domain.com"
                  style={{
                    width: '100%',
                    backgroundColor: '#242424',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px 14px',
                    color: '#FFFDEB',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--color-blue)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: '700', color: 'var(--color-lavender)', marginBottom: '5px' }}>
                  MESSAGE / INITIATIVE *
                </label>
                <textarea
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Let's build something intelligent..."
                  style={{
                    width: '100%',
                    backgroundColor: '#242424',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px 14px',
                    color: '#FFFDEB',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    resize: 'vertical',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--color-blue)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                />
              </div>

              {/* Electric Blue CTA Button */}
              <button
                type="submit"
                className="btn-cta-blue"
                style={{ width: 'fit-content', marginTop: '0.25rem', padding: '0.7rem 1.6rem', fontSize: '0.8rem' }}
              >
                <span>LET'S TALK →</span>
              </button>
            </form>
          </div>

          {/* Right Column: Exact Digital Event Pass ID Card with Lanyard */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            paddingTop: '0.5rem',
            width: '100%'
          }}>

            {/* Vertical Lavender Hanging Lanyard Strap */}
            <div style={{
              position: 'relative',
              width: '46px',
              height: '75px',
              backgroundColor: 'var(--color-lavender)',
              borderLeft: '2px dashed rgba(25, 25, 25, 0.35)',
              borderRight: '2px dashed rgba(25, 25, 25, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(0, 0, 0, 0.45)',
              zIndex: 2
            }}>
              {/* Vertical Monospace Strap Text */}
              <div style={{
                writingMode: 'vertical-rl',
                transform: 'rotate(180deg)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.55rem',
                fontWeight: '800',
                color: '#191919',
                letterSpacing: '0.12em',
                whiteSpace: 'nowrap',
                textTransform: 'uppercase'
              }}>
                YATHARTH GUPTA • ENGINEER • BUILDER
              </div>
            </div>

            {/* Metallic Lanyard Clip / Carabiner Hardware */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: '-3px',
              zIndex: 3
            }}>
              {/* Carabiner Clasp Body */}
              <div style={{
                width: '26px',
                height: '14px',
                backgroundColor: '#4A4A4A',
                border: '2px solid #888888',
                borderRadius: '4px',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.4)'
              }} />
              {/* Ring Wire Link into ID Card Hole */}
              <div style={{
                width: '9px',
                height: '12px',
                border: '2.5px solid #AAAAAA',
                borderTop: 'none',
                borderRadius: '0 0 5px 5px'
              }} />
            </div>

            {/* Floating Tilted ID Card Badge Panel */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{
                marginTop: '-5px',
                width: '100%',
                maxWidth: '430px',
                backgroundColor: '#FFFDEB',
                color: '#191919',
                border: '3px solid #191919',
                borderRadius: '20px',
                padding: '1.2rem 1.35rem 1.35rem',
                boxShadow: isHovered
                  ? '13px 13px 0px var(--color-lavender), 13px 13px 0px 3px #191919'
                  : '9px 9px 0px var(--color-lavender), 9px 9px 0px 3px #191919',
                transform: isHovered ? 'rotate(0deg) translateY(-4px)' : 'rotate(-1.5deg)',
                transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease',
                position: 'relative',
                zIndex: 4
              }}
            >
              {/* Badge Lanyard Slot Hole (Oval Cutout) */}
              <div style={{
                width: '50px',
                height: '10px',
                backgroundColor: '#191919',
                borderRadius: '6px',
                margin: '0 auto 12px auto'
              }} />

              {/* Badge Header Row */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '2px solid #191919',
                paddingBottom: '8px',
                marginBottom: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-blue)',
                    display: 'inline-block'
                  }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: '800', letterSpacing: '0.06em' }}>
                    DIGITAL EVENT PASS // 2024–2028
                  </span>
                </div>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  fontWeight: '800',
                  backgroundColor: 'var(--color-yellow)',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-pill)',
                  border: '1.5px solid #191919'
                }}>
                  ALL-ACCESS
                </span>
              </div>

              {/* Photo & Identity Section with Dotted Matrix Background */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '96px 1fr',
                gap: '12px',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                border: '2px solid #191919',
                borderRadius: 'var(--radius-md)',
                padding: '10px',
                marginBottom: '12px',
                backgroundImage: 'radial-gradient(rgba(25, 25, 25, 0.28) 1.2px, transparent 1.2px)',
                backgroundSize: '9px 9px'
              }}>
                {/* Yatharth Photo */}
                <div style={{
                  width: '96px',
                  height: '110px',
                  border: '2px solid #191919',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  boxShadow: '3px 3px 0 #191919',
                  backgroundColor: 'var(--bg-cream)'
                }}>
                  <img
                    src={yatharthPhoto}
                    alt="Yatharth Gupta"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                </div>

                {/* Profile Info */}
                <div>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    fontWeight: '700',
                    color: '#191919',
                    backgroundColor: 'var(--color-lavender)',
                    padding: '2px 7px',
                    borderRadius: 'var(--radius-pill)',
                    marginBottom: '4px',
                    border: '1px solid #191919'
                  }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#22c55e' }} />
                    ACTIVE // READY TO BUILD
                  </div>

                  <div style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: '900',
                    fontSize: '1.3rem',
                    lineHeight: '1.1',
                    color: '#191919',
                    letterSpacing: '-0.02em',
                    marginBottom: '3px'
                  }}>
                    YATHARTH GUPTA
                  </div>

                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: 'var(--color-blue)',
                    fontWeight: '800',
                    marginBottom: '5px'
                  }}>
                    AI/ML • SOFTWARE ENGINEERING • IoT
                  </div>

                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.64rem',
                    color: '#4A4A45',
                    lineHeight: '1.35'
                  }}>
                    B.Tech IT-IoT | MITS Gwalior<br />
                    <strong style={{ color: '#191919' }}>CGPA: 8.02 / 10</strong>
                  </div>
                </div>
              </div>

              {/* Verified Credentials Pills */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '6px',
                marginBottom: '10px'
              }}>
                <div style={{
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid #191919',
                  borderRadius: 'var(--radius-sm)',
                  padding: '5px 4px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.54rem', color: '#6E6D65' }}>TATA INNOVATE</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: '800', color: '#191919' }}>Top 100</div>
                </div>
                <div style={{
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid #191919',
                  borderRadius: 'var(--radius-sm)',
                  padding: '5px 4px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.54rem', color: '#6E6D65' }}>PROJECT AWARD</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: '800', color: 'var(--color-blue)' }}>TERRANEX 🏆</div>
                </div>
                <div style={{
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid #191919',
                  borderRadius: 'var(--radius-sm)',
                  padding: '5px 4px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.54rem', color: '#6E6D65' }}>DATA SCIENCE</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: '800', color: '#191919' }}>Alfido Tech</div>
                </div>
              </div>

              {/* Social Profiles Quick Bar */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '8px',
                margin: '10px 0'
              }}>
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '5px 12px',
                    backgroundColor: '#191919',
                    color: '#FFFDEB',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-mono)',
                    textDecoration: 'none',
                    fontWeight: '700'
                  }}
                >
                  <FaGithub size={12} /> GitHub
                </a>
                <a
                  href={PERSONAL_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '5px 12px',
                    backgroundColor: 'var(--color-blue)',
                    color: '#FFFDEB',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-mono)',
                    textDecoration: 'none',
                    fontWeight: '700'
                  }}
                >
                  <FaLinkedin size={12} /> LinkedIn
                </a>
                <a
                  href={PERSONAL_INFO.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LeetCode"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '5px 12px',
                    backgroundColor: 'var(--color-yellow)',
                    color: '#191919',
                    border: '1.5px solid #191919',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-mono)',
                    textDecoration: 'none',
                    fontWeight: '700'
                  }}
                >
                  <SiLeetcode size={12} /> LeetCode
                </a>
              </div>

              {/* SVG Barcode Vector Graphic */}
              <div style={{ margin: '8px 0 6px 0', opacity: 0.85 }}>
                <svg viewBox="0 0 280 20" width="100%" height="18" style={{ display: 'block' }}>
                  <rect x="0" y="0" width="4" height="20" fill="#191919" />
                  <rect x="6" y="0" width="2" height="20" fill="#191919" />
                  <rect x="10" y="0" width="6" height="20" fill="#191919" />
                  <rect x="18" y="0" width="2" height="20" fill="#191919" />
                  <rect x="22" y="0" width="4" height="20" fill="#191919" />
                  <rect x="28" y="0" width="8" height="20" fill="#191919" />
                  <rect x="38" y="0" width="3" height="20" fill="#191919" />
                  <rect x="44" y="0" width="5" height="20" fill="#191919" />
                  <rect x="52" y="0" width="2" height="20" fill="#191919" />
                  <rect x="56" y="0" width="6" height="20" fill="#191919" />
                  <rect x="64" y="0" width="3" height="20" fill="#191919" />
                  <rect x="70" y="0" width="5" height="20" fill="#191919" />
                  <rect x="78" y="0" width="7" height="20" fill="#191919" />
                  <rect x="88" y="0" width="2" height="20" fill="#191919" />
                  <rect x="92" y="0" width="4" height="20" fill="#191919" />
                  <rect x="98" y="0" width="6" height="20" fill="#191919" />
                  <rect x="106" y="0" width="3" height="20" fill="#191919" />
                  <rect x="112" y="0" width="5" height="20" fill="#191919" />
                  <rect x="120" y="0" width="2" height="20" fill="#191919" />
                  <rect x="124" y="0" width="7" height="20" fill="#191919" />
                  <rect x="134" y="0" width="4" height="20" fill="#191919" />
                  <rect x="140" y="0" width="2" height="20" fill="#191919" />
                  <rect x="144" y="0" width="6" height="20" fill="#191919" />
                  <rect x="152" y="0" width="4" height="20" fill="#191919" />
                  <rect x="158" y="0" width="2" height="20" fill="#191919" />
                  <rect x="162" y="0" width="5" height="20" fill="#191919" />
                  <rect x="170" y="0" width="7" height="20" fill="#191919" />
                  <rect x="180" y="0" width="3" height="20" fill="#191919" />
                  <rect x="186" y="0" width="5" height="20" fill="#191919" />
                  <rect x="194" y="0" width="2" height="20" fill="#191919" />
                  <rect x="198" y="0" width="6" height="20" fill="#191919" />
                  <rect x="206" y="0" width="4" height="20" fill="#191919" />
                  <rect x="212" y="0" width="2" height="20" fill="#191919" />
                  <rect x="216" y="0" width="5" height="20" fill="#191919" />
                  <rect x="224" y="0" width="7" height="20" fill="#191919" />
                  <rect x="234" y="0" width="3" height="20" fill="#191919" />
                  <rect x="240" y="0" width="5" height="20" fill="#191919" />
                  <rect x="248" y="0" width="3" height="20" fill="#191919" />
                  <rect x="254" y="0" width="6" height="20" fill="#191919" />
                  <rect x="262" y="0" width="3" height="20" fill="#191919" />
                  <rect x="268" y="0" width="5" height="20" fill="#191919" />
                  <rect x="276" y="0" width="4" height="20" fill="#191919" />
                </svg>
              </div>

              {/* Closing Motto Line at Bottom */}
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontWeight: '900',
                fontSize: '0.72rem',
                letterSpacing: '0.08em',
                color: '#191919',
                textAlign: 'center',
                paddingTop: '8px',
                borderTop: '2px dashed #191919'
              }}>
                BUILD. EXPERIMENT. ENGINEER. REPEAT.
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
