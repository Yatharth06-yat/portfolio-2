import React, { useState } from 'react';
import { sound } from '../../utils/audio';

export default function MultiExitVisualizer() {
  const [activeSample, setActiveSample] = useState('walking');

  const samples = {
    walking: {
      name: 'Steady Walking',
      type: 'Routine Activity',
      exit: 1,
      exitName: 'Early Exit #1 (Edge Head)',
      confidence: '96.4%',
      latency: '11.8 ms',
      powerSaving: '74.2%',
      decision: 'WALKING CONFIRMED (Terminated Early)',
      description: 'High-confidence classification at first exit head avoids evaluating deeper dense layers, saving massive energy on edge silicon.'
    },
    stairs: {
      name: 'Ascending Stairs',
      type: 'Intermediate Activity',
      exit: 2,
      exitName: 'Early Exit #2 (Mid Head)',
      confidence: '92.1%',
      latency: '24.6 ms',
      powerSaving: '42.0%',
      decision: 'STAIR ASCENT DETECTED',
      description: 'Intermediate feature variance routed to second exit block for refined temporal frequency classification.'
    },
    fall: {
      name: 'Rapid Fall Anomaly',
      type: 'Critical Event (SisFall)',
      exit: 3,
      exitName: 'Final Deep Classifier',
      confidence: '98.7%',
      latency: '48.2 ms',
      powerSaving: '0% (Full Deep Inference)',
      decision: 'FALL EMERGENCY TRIGGERED',
      description: 'High-entropy sudden acceleration shifts through full multi-stage convolutional backbone for maximum diagnostic certainty.'
    }
  };

  const curr = samples[activeSample];

  const handleSelect = (key) => {
    setActiveSample(key);
    sound.playClick();
  };

  return (
    <div style={{
      backgroundColor: '#0F1215',
      border: '1px solid var(--border-subtle)',
      borderRadius: '8px',
      padding: '24px',
      fontFamily: 'var(--font-body)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--accent-lime)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em'
          }}>
            [ NEURAL INFERENCE ENGINE // GREENEDGE-HAR ]
          </span>
          <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginTop: '4px' }}>
            Adaptive Early-Exit Routing Pipeline
          </h4>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {Object.keys(samples).map((key) => (
            <button
              key={key}
              onClick={() => handleSelect(key)}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                padding: '6px 12px',
                borderRadius: '4px',
                border: activeSample === key ? '1px solid var(--accent-lime)' : '1px solid var(--border-subtle)',
                backgroundColor: activeSample === key ? 'var(--accent-lime-dim)' : 'rgba(255,255,255,0.03)',
                color: activeSample === key ? 'var(--accent-lime)' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {samples[key].name}
            </button>
          ))}
        </div>
      </div>

      {/* Network Architecture Pipeline Flow */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '12px',
        margin: '20px 0'
      }}>
        {/* Stage 1 */}
        <div style={{
          backgroundColor: '#161A20',
          border: '1px solid var(--border-subtle)',
          borderRadius: '6px',
          padding: '12px',
          textAlign: 'center'
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#8E9298' }}>STAGE 01</div>
          <div style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--text-primary)', margin: '4px 0' }}>Raw IMU Stream</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-lime)' }}>[ax, ay, az] @ 50Hz</div>
        </div>

        {/* Stage 2 / Exit 1 */}
        <div style={{
          backgroundColor: curr.exit === 1 ? 'rgba(213, 255, 63, 0.12)' : '#161A20',
          border: curr.exit === 1 ? '1.5px solid var(--accent-lime)' : '1px solid var(--border-subtle)',
          borderRadius: '6px',
          padding: '12px',
          textAlign: 'center',
          position: 'relative'
        }}>
          {curr.exit === 1 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '8px',
              backgroundColor: 'var(--accent-lime)',
              color: '#111315',
              fontSize: '0.6rem',
              fontWeight: '700',
              padding: '2px 6px',
              borderRadius: '2px'
            }}>TERMINATED HERE</span>
          )}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#8E9298' }}>CONV BLOCK 1</div>
          <div style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--text-primary)', margin: '4px 0' }}>Early Exit #1</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: curr.exit === 1 ? 'var(--accent-lime)' : '#8E9298' }}>
            Threshold: &gt;0.90
          </div>
        </div>

        {/* Stage 3 / Exit 2 */}
        <div style={{
          backgroundColor: curr.exit === 2 ? 'rgba(213, 255, 63, 0.12)' : '#161A20',
          border: curr.exit === 2 ? '1.5px solid var(--accent-lime)' : '1px solid var(--border-subtle)',
          borderRadius: '6px',
          padding: '12px',
          textAlign: 'center',
          position: 'relative'
        }}>
          {curr.exit === 2 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '8px',
              backgroundColor: 'var(--accent-lime)',
              color: '#111315',
              fontSize: '0.6rem',
              fontWeight: '700',
              padding: '2px 6px',
              borderRadius: '2px'
            }}>TERMINATED HERE</span>
          )}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#8E9298' }}>CONV BLOCK 2</div>
          <div style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--text-primary)', margin: '4px 0' }}>Early Exit #2</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: curr.exit === 2 ? 'var(--accent-lime)' : '#8E9298' }}>
            Threshold: &gt;0.85
          </div>
        </div>

        {/* Stage 4 / Final Exit */}
        <div style={{
          backgroundColor: curr.exit === 3 ? 'rgba(213, 255, 63, 0.12)' : '#161A20',
          border: curr.exit === 3 ? '1.5px solid var(--accent-lime)' : '1px solid var(--border-subtle)',
          borderRadius: '6px',
          padding: '12px',
          textAlign: 'center',
          position: 'relative'
        }}>
          {curr.exit === 3 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '8px',
              backgroundColor: 'var(--accent-lime)',
              color: '#111315',
              fontSize: '0.6rem',
              fontWeight: '700',
              padding: '2px 6px',
              borderRadius: '2px'
            }}>TERMINATED HERE</span>
          )}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#8E9298' }}>DENSE CLASSIFIER</div>
          <div style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--text-primary)', margin: '4px 0' }}>Final Exit</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: curr.exit === 3 ? 'var(--accent-lime)' : '#8E9298' }}>
            Full Backbone
          </div>
        </div>
      </div>

      {/* Metrics Banner */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '12px',
        backgroundColor: '#13161A',
        borderRadius: '6px',
        padding: '16px',
        border: '1px solid var(--border-subtle)'
      }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#8E9298' }}>CLASSIFICATION RESULT</div>
          <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--accent-lime)', marginTop: '2px' }}>{curr.decision}</div>
          <div style={{ fontSize: '0.75rem', color: '#A1A6AD', marginTop: '2px' }}>Confidence: {curr.confidence}</div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#8E9298' }}>INFERENCE LATENCY</div>
          <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--text-primary)', marginTop: '2px' }}>{curr.latency}</div>
          <div style={{ fontSize: '0.75rem', color: '#A1A6AD', marginTop: '2px' }}>On-chip runtime</div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#8E9298' }}>ENERGY SAVING</div>
          <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--accent-lime)', marginTop: '2px' }}>{curr.powerSaving}</div>
          <div style={{ fontSize: '0.75rem', color: '#A1A6AD', marginTop: '2px' }}>vs monolithic CNN</div>
        </div>
      </div>
      <p style={{ fontSize: '0.85rem', color: '#8E9298', marginTop: '14px', lineHeight: 1.5 }}>
        {curr.description}
      </p>
    </div>
  );
}

