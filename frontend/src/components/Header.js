import React from "react";

function Header({ status }) {
  if (!status) return null;

  const getModeColor = (profile) => {
    return profile === "offline" ? "#10b981" : "#3b82f6";
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-title">
          <h1>Voice Assistant</h1>
          <p>Conversational AI with voice</p>
        </div>

        <div className="header-status">
          <div className="status-item">
            <span className="status-label">Mode</span>
            <div
              className="status-badge"
              style={{ backgroundColor: getModeColor(status.profile) }}
            >
              {status.profile === "offline" ? "🟢 Offline" : "🔵 Cloud"}
            </div>
          </div>

          <div className="status-item">
            <span className="status-label">STT</span>
            <span className="status-value">{status.providers?.stt || "—"}</span>
          </div>

          <div className="status-item">
            <span className="status-label">LLM</span>
            <span className="status-value">{status.providers?.llm || "—"}</span>
          </div>

          <div className="status-item">
            <span className="status-label">TTS</span>
            <span className="status-value">{status.providers?.tts || "—"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
