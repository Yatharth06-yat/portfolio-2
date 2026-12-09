import React, { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('CALIBRATING SILICON KERNEL');

  useEffect(() => {
    const phases = [
      'CALIBRATING SILICON KERNEL...',
      'INITIALIZING THREE.JS 3D SCENES...',
      'BINDING ESP32 TELEMETRY BUS...',
      'LOADING NEURAL NETWORK TENSORS...',
      'SYSTEM READY // YATHARTH GUPTA'
    ];

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 4;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 400);
      } else {
        setProgress(current);
        const phaseIdx = Math.min(Math.floor((current / 100) * phases.length), phases.length - 1);
        setPhase(phases[phaseIdx]);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: '#111315',
      zIndex: 99999,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 'clamp(2rem, 5vw, 4rem)',
      fontFamily: 'var(--font-mono)',
      color: '#F4F1EA',
      pointerEvents: 'all'
    }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '0.8125rem', letterSpacing: '0.12em', color: 'var(--accent-lime)' }}>
          YG // ARCHITECTURAL PORTFOLIO 2026
        </div>
        <div style={{ fontSize: '0.75rem', color: '#8E9298' }}>
          MITS GWALIOR (2024–2028)
        </div>
      </div>

      {/* Center Counter */}
      <div style={{ maxWidth: '800px' }}>
        <div style={{
          fontSize: 'clamp(4rem, 14vw, 10rem)',
          fontFamily: 'var(--font-display)',
          fontWeight: '700',
          lineHeight: '0.9',
          letterSpacing: '-0.04em',
          color: '#F4F1EA',
          display: 'flex',
          alignItems: 'baseline',
          gap: '12px'
        }}>
          <span>{String(progress).padStart(2, '0')}</span>
          <span style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)', color: 'var(--accent-lime)' }}>%</span>
        </div>

        <div style={{
          fontSize: '0.85rem',
          letterSpacing: '0.1em',
          color: 'var(--accent-lime)',
          marginTop: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <span style={{
            display: 'inline-block',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent-lime)',
            animation: 'pulseDot 1.2s infinite'
          }}></span>
          <span>{phase}</span>
        </div>
      </div>

      {/* Bottom Progress Track */}
      <div>
        <div style={{
          width: '100%',
          height: '2px',
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            width: `${progress}%`,
            backgroundColor: 'var(--accent-lime)',
            transition: 'width 0.08s ease-out'
          }}></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#666C77', marginTop: '10px' }}>
          <span>AI/ML • EMBEDDED IoT • ALGORITHMS</span>
          <span>INITIALIZING WORKSPACE</span>
        </div>
      </div>
    </div>
  );
}

