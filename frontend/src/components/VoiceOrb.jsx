import { useState, useEffect } from 'react';

export default function VoiceOrb({ state, onClick }) {
  const isListening = state === 'listening';
  const isSpeaking = state === 'speaking';
  const isActive = isListening || isSpeaking;

  const gradient = isSpeaking
    ? 'radial-gradient(circle at 35% 35%, #a78bfa, #6366f1 55%, #1e1b4b)'
    : isListening
    ? 'radial-gradient(circle at 35% 35%, #c084fc, #8b5cf6 55%, #2e1065)'
    : 'radial-gradient(circle at 35% 35%, #818cf8, #4f46e5 60%, #1e1b4b)';

  const glow = isSpeaking
    ? '0 0 60px 20px rgba(99,102,241,0.55), 0 0 120px 40px rgba(99,102,241,0.2)'
    : isListening
    ? '0 0 60px 20px rgba(139,92,246,0.55), 0 0 120px 40px rgba(139,92,246,0.2)'
    : '0 0 30px 10px rgba(99,102,241,0.25), 0 0 60px 20px rgba(99,102,241,0.08)';

  const label = isSpeaking ? 'Speaking...' : isListening ? 'Listening...' : 'Tap to speak';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', userSelect: 'none' }}>
      <div style={{ position: 'relative', width: '220px', height: '220px' }}>
        {/* Ripple rings */}
        <div
          style={{
            position: 'absolute',
            width: '160px',
            height: '160px',
            left: '50%',
            top: '50%',
            marginLeft: '-80px',
            marginTop: '-80px',
            borderRadius: '50%',
            border: '1px solid rgba(99,102,241,0.3)',
            animation: `ripple ${isActive ? '1.8' : '3.5'}s ease-out infinite`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '160px',
            height: '160px',
            left: '50%',
            top: '50%',
            marginLeft: '-80px',
            marginTop: '-80px',
            borderRadius: '50%',
            border: '1px solid rgba(99,102,241,0.2)',
            animation: `ripple2 ${isActive ? '1.8' : '3.5'}s ease-out 0.6s infinite`,
          }}
        />
        {isActive && (
          <div
            style={{
              position: 'absolute',
              width: '160px',
              height: '160px',
              left: '50%',
              top: '50%',
              marginLeft: '-80px',
              marginTop: '-80px',
              borderRadius: '50%',
              border: '1px solid rgba(139,92,246,0.15)',
              animation: `ripple3 ${isActive ? '1.8' : '3.5'}s ease-out 1.1s infinite`,
            }}
          />
        )}

        {/* Main orb */}
        <div
          onClick={onClick}
          style={{
            position: 'absolute',
            width: '160px',
            height: '160px',
            left: '50%',
            top: '50%',
            marginLeft: '-80px',
            marginTop: '-80px',
            borderRadius: '50%',
            cursor: 'pointer',
            background: gradient,
            boxShadow: glow,
            animation: isSpeaking ? 'orbSpeaking 0.7s ease-in-out infinite' : 'breathe 3.2s ease-in-out infinite',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Shimmer */}
          <div
            style={{
              position: 'absolute',
              inset: '8px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.22) 0%, transparent 65%)',
              pointerEvents: 'none',
            }}
          />

          {/* Waveform bars when speaking */}
          {isSpeaking && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px' }}>
              {[0.6, 1, 0.75, 1.2, 0.85, 1.1, 0.65].map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: '3px',
                    borderRadius: '100px',
                    background: 'rgba(255,255,255,0.6)',
                    '--min': `${8 * h}px`,
                    '--max': `${28 * h}px`,
                    animation: `waveBar 0.5s ease-in-out ${i * 0.07}s infinite`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Mic icon */}
          {!isSpeaking && (
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="9" y="2" width="6" height="11" rx="3" />
              <path d="M5 10a7 7 0 0 0 14 0" />
              <line x1="12" y1="19" x2="12" y2="22" />
              <line x1="9" y1="22" x2="15" y2="22" />
            </svg>
          )}
        </div>
      </div>

      <p
        style={{
          fontSize: '12px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          fontWeight: 300,
          color: 'rgba(167,139,250,0.8)',
          animation: 'fadeIn 0.35s ease-out',
          margin: 0,
        }}
      >
        {label}
      </p>

      <style>{`
        @keyframes ripple {
          0% { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(2.6); opacity: 0; }
        }
        @keyframes ripple2 {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(3.2); opacity: 0; }
        }
        @keyframes ripple3 {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(3.8); opacity: 0; }
        }
        @keyframes breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.025); }
        }
        @keyframes orbSpeaking {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.07); }
          50% { transform: scale(0.97); }
          75% { transform: scale(1.05); }
        }
        @keyframes waveBar {
          0%, 100% { height: var(--min); }
          50% { height: var(--max); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
