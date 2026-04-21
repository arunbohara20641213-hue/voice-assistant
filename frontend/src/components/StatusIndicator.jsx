export default function StatusIndicator({ online, stt, llm, tts }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ position: 'relative', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              position: 'absolute',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: online ? 'rgba(34,197,94,0.35)' : 'rgba(239,68,68,0.35)',
              animation: 'pulse 1.6s ease-in-out infinite',
            }}
          />
          <div
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: online ? '#4ade80' : '#f87171',
              position: 'relative',
            }}
          />
        </div>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: online ? 'rgba(134,239,172,0.85)' : 'rgba(252,165,165,0.85)',
          }}
        >
          {online ? 'Online' : 'Offline'}
        </span>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <ModeChip icon="🎤" label="STT" value={stt} />
        <ModeChip icon="🧠" label="LLM" value={llm} />
        <ModeChip icon="🔊" label="TTS" value={tts} />
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.7); }
        }
      `}</style>
    </div>
  );
}

function ModeChip({ icon, label, value }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 12px',
        borderRadius: '100px',
        fontSize: '12px',
        fontWeight: 500,
        background: 'rgba(99,102,241,0.12)',
        border: '1px solid rgba(99,102,241,0.25)',
        color: 'rgba(199,210,254,0.8)',
        boxShadow: '0 0 8px rgba(99,102,241,0.08)',
      }}
    >
      <span>{icon}</span>
      <span style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</span>
      <span>{value}</span>
    </div>
  );
}
