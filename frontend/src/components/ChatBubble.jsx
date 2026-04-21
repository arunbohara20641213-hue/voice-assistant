export function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', marginBottom: '12px', animation: 'fadeSlideIn 0.3s ease-out' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '10px 16px',
          borderRadius: '20px 20px 20px 4px',
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {[0, 200, 400].map((delay, i) => (
          <div
            key={i}
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'rgba(167,139,250,0.7)',
              animation: `blink 0.8s ease-in-out ${delay}ms infinite`,
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes blink {
          0%, 80%, 100% { transform: scale(1); opacity: 0.4; }
          40% { transform: scale(1.5); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export function ErrorCard({ message }) {
  return (
    <div style={{ marginBottom: '12px', maxWidth: '280px', animation: 'fadeSlideIn 0.35s ease-out' }}>
      <div
        style={{
          borderRadius: '20px',
          padding: '16px',
          background: 'rgba(239,68,68,0.08)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(239,68,68,0.25)',
          boxShadow: '0 4px 24px rgba(239,68,68,0.1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span style={{ fontSize: '18px' }}>⚠️</span>
          <span style={{ color: 'rgb(252,165,165)', fontSize: '13px', fontWeight: 500 }}>{message}</span>
        </div>
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '12px', margin: '0 0 12px' }}>
          The local LLM service is unavailable. Choose how to continue:
        </p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            style={{
              flex: 1,
              fontSize: '12px',
              borderRadius: '12px',
              padding: '8px 12px',
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'inherit',
              background: 'rgba(239,68,68,0.18)',
              color: 'rgba(252,165,165,0.9)',
              border: '1px solid rgba(239,68,68,0.3)',
            }}
          >
            Start locally
          </button>
          <button
            style={{
              flex: 1,
              fontSize: '12px',
              borderRadius: '12px',
              padding: '8px 12px',
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'inherit',
              background: 'rgba(99,102,241,0.25)',
              color: 'rgba(199,210,254,0.9)',
              border: '1px solid rgba(99,102,241,0.3)',
            }}
          >
            Switch to cloud
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}

export default function ChatBubble({ message, isUser, isError }) {
  if (isError) {
    return <ErrorCard message={message} />;
  }

  return (
    <div style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', marginBottom: '12px', animation: 'fadeSlideIn 0.32s ease-out' }}>
      <div
        style={{
          maxWidth: '260px',
          padding: '10px 16px',
          fontSize: '13px',
          lineHeight: 1.55,
          ...(isUser
            ? {
                background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
                color: 'rgba(255,255,255,0.95)',
                borderRadius: '20px 20px 4px 20px',
                boxShadow: '0 4px 20px rgba(99,102,241,0.35)',
              }
            : {
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(16px)',
                color: 'rgba(255,255,255,0.85)',
                borderRadius: '20px 20px 20px 4px',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
              }),
        }}
      >
        {message}
      </div>
      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
