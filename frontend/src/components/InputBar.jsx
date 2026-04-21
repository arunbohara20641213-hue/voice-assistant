import { useState } from 'react';

export default function InputBar({ onSend, onMicToggle, isListening, loading }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    const trimmedText = String(text || '').trim();
    if (trimmedText.length > 0 && onSend) {
      onSend(trimmedText);
      setText('');
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const showSendButton = text && String(text).length > 0;

  return (
    <div style={{ padding: '8px 16px 24px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '8px 10px',
          borderRadius: '100px',
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        {/* Mic Button */}
        <button
          onClick={() => onMicToggle && onMicToggle()}
          disabled={loading}
          style={{
            position: 'relative',
            flexShrink: 0,
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: isListening ? 'linear-gradient(135deg, #7c3aed, #4f46e5)' : 'rgba(255,255,255,0.08)',
            boxShadow: isListening ? '0 0 20px rgba(139,92,246,0.6), 0 0 40px rgba(99,102,241,0.3)' : 'none',
            animation: isListening ? 'micPulse 1.2s ease-in-out infinite' : 'none',
            opacity: loading ? 0.6 : 1,
            transition: 'all 0.2s ease',
          }}
        >
          {isListening && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                border: '2px solid rgba(139,92,246,0.6)',
                animation: 'micRipple 1.1s ease-out infinite',
              }}
            />
          )}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isListening ? 'white' : 'rgba(167,139,250,0.8)'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="9" y="2" width="6" height="11" rx="3" />
            <path d="M5 10a7 7 0 0 0 14 0" />
            <line x1="12" y1="19" x2="12" y2="22" />
            <line x1="9" y1="22" x2="15" y2="22" />
          </svg>
        </button>

        {/* Input */}
        <input
          type="text"
          value={text || ''}
          onChange={(e) => setText(e.target.value || '')}
          onKeyDown={handleKey}
          disabled={loading}
          placeholder="Type a message or use the mic…"
          style={{
            flex: 1,
            outline: 'none',
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.85)',
            fontSize: '14px',
            fontFamily: 'inherit',
            caretColor: '#8b5cf6',
            opacity: loading ? 0.6 : 1,
          }}
        />

        {/* Send Button */}
        {showSendButton ? (
          <button
            onClick={handleSend}
            disabled={loading}
            style={{
              flexShrink: 0,
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
              boxShadow: '0 0 16px rgba(99,102,241,0.5)',
              opacity: loading ? 0.6 : 1,
              transition: 'all 0.2s ease',
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        ) : null}
      </div>

      <style>{`
        @keyframes micPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes micRipple {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.7); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
