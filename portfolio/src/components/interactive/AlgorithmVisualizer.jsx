import React, { useState } from 'react';
import { sound } from '../../utils/audio';

export default function AlgorithmVisualizer() {
  const [array] = useState([2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 81, 93, 105, 120, 142, 168]);
  const [target, setTarget] = useState(72);
  const [low, setLow] = useState(0);
  const [high, setHigh] = useState(15);
  const [mid, setMid] = useState(Math.floor((0 + 15) / 2));
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState('Initialized. Ready to search.');
  const [found, setFound] = useState(false);

  const resetSearch = (newTarget = target) => {
    setLow(0);
    const initialHigh = array.length - 1;
    setHigh(initialHigh);
    const initialMid = Math.floor(initialHigh / 2);
    setMid(initialMid);
    setStep(0);
    setFound(false);
    setStatus(`Target: ${newTarget}. Array initialized with ${array.length} sorted elements.`);
    sound.playClick();
  };

  const stepForward = () => {
    if (found || low > high) return;

    sound.playHover();
    const currentMid = Math.floor((low + high) / 2);
    setMid(currentMid);
    const midVal = array[currentMid];

    const currentStep = step + 1;
    setStep(currentStep);

    if (midVal === target) {
      setFound(true);
      setStatus(`Target ${target} located at index [${currentMid}] in ${currentStep} binary step(s)!`);
      sound.playNodeInspect();
    } else if (midVal < target) {
      const nextLow = currentMid + 1;
      setLow(nextLow);
      setStatus(`Index [${currentMid}] val (${midVal}) < ${target}. Searching right subarray: low = ${nextLow}`);
    } else {
      const nextHigh = currentMid - 1;
      setHigh(nextHigh);
      setStatus(`Index [${currentMid}] val (${midVal}) > ${target}. Searching left subarray: high = ${nextHigh}`);
    }
  };

  return (
    <div style={{
      backgroundColor: '#1E1E1E',
      borderRadius: 'var(--radius-md)',
      padding: '16px',
      fontFamily: 'var(--font-mono)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <span style={{ fontSize: '0.7rem', color: 'var(--color-yellow)', letterSpacing: '0.08em', fontWeight: '800' }}>
            [ ALGORITHMIC ENGINE // BINARY SEARCH ]
          </span>
          <div style={{ fontSize: '0.9rem', color: '#FFFDEB', fontFamily: 'var(--font-sans)', fontWeight: '700', marginTop: '2px' }}>
            O(log N) Divide & Conquer Execution
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.72rem', color: '#B2B0A6' }}>Target:</span>
          <select
            value={target}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              setTarget(val);
              resetSearch(val);
            }}
            style={{
              backgroundColor: '#111111',
              border: '1.5px solid #444',
              color: 'var(--color-yellow)',
              padding: '3px 6px',
              borderRadius: '4px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              cursor: 'pointer'
            }}
          >
            {array.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <button
            onClick={stepForward}
            disabled={found || low > high}
            style={{
              backgroundColor: found ? '#333333' : 'var(--color-yellow)',
              color: found ? '#888' : '#191919',
              border: 'none',
              padding: '4px 10px',
              borderRadius: '4px',
              fontSize: '0.72rem',
              fontWeight: '800',
              cursor: found ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {found ? '✓ Solved' : 'Step ▶'}
          </button>
          <button
            onClick={() => resetSearch(target)}
            style={{
              backgroundColor: 'transparent',
              color: '#FFFDEB',
              border: '1px solid #444',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '0.72rem',
              cursor: 'pointer'
            }}
          >
            ↺ Reset
          </button>
        </div>
      </div>

      {/* Array Elements Visual Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(16, minmax(36px, 1fr))',
        gap: '3px',
        margin: '12px 0',
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        paddingBottom: '4px'
      }}>
        {array.map((val, idx) => {
          const isMid = idx === mid;
          const isTarget = val === target && found;
          const inRange = idx >= low && idx <= high;

          let bg = '#161616';
          let border = '1px solid #333';
          let textColor = '#666';

          if (inRange) {
            bg = '#2A2A2A';
            textColor = '#FFFDEB';
          }
          if (isMid) {
            bg = 'rgba(255, 215, 106, 0.2)';
            border = '1.5px solid var(--color-yellow)';
            textColor = 'var(--color-yellow)';
          }
          if (isTarget) {
            bg = 'var(--color-yellow)';
            textColor = '#191919';
            border = '1.5px solid #ffffff';
          }

          return (
            <div
              key={idx}
              style={{
                backgroundColor: bg,
                border: border,
                borderRadius: '3px',
                padding: '6px 2px',
                textAlign: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ fontSize: '0.55rem', color: '#888' }}>[{idx}]</div>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: textColor, marginTop: '2px' }}>
                {val}
              </div>
              <div style={{ fontSize: '0.5rem', minHeight: '10px', marginTop: '2px', color: 'var(--color-yellow)' }}>
                {idx === low && idx === high && isMid ? 'L=M=H' :
                 idx === low ? 'LOW' :
                 idx === high ? 'HIGH' :
                 isMid ? 'MID' : ''}
              </div>
            </div>
          );
        })}
      </div>

      {/* Status & Complexity Panel */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))',
        gap: '8px',
        backgroundColor: '#141414',
        padding: '8px 12px',
        borderRadius: '4px',
        border: '1px solid #333',
        fontSize: '0.7rem'
      }}>
        <div>
          <span style={{ color: '#888' }}>STATE:</span>
          <div style={{ color: found ? 'var(--color-yellow)' : '#FFFDEB', marginTop: '2px', fontWeight: '500' }}>
            {status}
          </div>
        </div>
        <div>
          <span style={{ color: '#888' }}>COMPLEXITY:</span>
          <div style={{ color: 'var(--color-lavender)', marginTop: '2px' }}>
            Time: O(log N) | Space: O(1) Aux
          </div>
        </div>
        <div>
          <span style={{ color: '#888' }}>COMPARISONS:</span>
          <div style={{ color: '#FFFDEB', marginTop: '2px' }}>
            {step} executed (Max 4 for N=16)
          </div>
        </div>
      </div>
    </div>
  );
}

