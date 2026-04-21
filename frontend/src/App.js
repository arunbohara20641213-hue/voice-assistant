import { useEffect, useRef, useState } from "react";
import { getStatus, respond } from "./api/client";
import VoiceOrb from "./components/VoiceOrb";
import ChatBubble, { TypingIndicator } from "./components/ChatBubble";
import InputBar from "./components/InputBar";
import StatusIndicator from "./components/StatusIndicator";
import "./App.css";

// Test rebuild trigger - updated

// Background component
function Background() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: "#0a0a0f" }} />
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          top: "-15%",
          left: "-10%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "ambientOrb1 12s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          bottom: "5%",
          right: "-8%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "ambientOrb2 15s ease-in-out 3s infinite",
        }}
      />
    </div>
  );
}

// Floating particles
function FloatingParticles() {
  const particles = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    x: 5 + Math.random() * 90,
    dur: 9 + Math.random() * 10,
    delay: Math.random() * 10,
    size: 1.5 + Math.random() * 2,
    dx: (Math.random() - 0.5) * 80,
  }));

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            bottom: "-10px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: "50%",
            background: "rgba(139,92,246,0.45)",
            "--dx": `${p.dx}px`,
            animation: `floatUp ${p.dur}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function App() {
  const [status, setStatus] = useState(null);
  const [messages, setMessages] = useState([]);
  const [orbState, setOrbState] = useState("idle");
  const [isTyping, setIsTyping] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    fetchStatus();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  async function fetchStatus() {
    try {
      const data = await getStatus();
      setStatus(data);
    } catch (err) {
      console.error("Failed to fetch status:", err);
    }
  }

  async function handleSend(text) {
    if (!text.trim()) return;

    setMessages((p) => [...p, { id: Date.now(), text, isUser: true }]);
    setLoading(true);
    setIsTyping(true);
    setOrbState("speaking");

    try {
      const result = await respond(text, sessionId || undefined);
      setSessionId(result.session_id);
      setMessages((p) => [
        ...p,
        { id: Date.now() + 1, text: result.response, isUser: false },
      ]);
    } catch (err) {
      console.error("Failed to get response:", err);
      setMessages((p) => [
        ...p,
        { id: Date.now() + 1, text: "Error: Could not get response", isUser: false, isError: true },
      ]);
    } finally {
      setLoading(false);
      setIsTyping(false);
      setOrbState("idle");
    }
  }

  const handleMic = () => {
    if (orbState === "listening") {
      setOrbState("idle");
    } else {
      setOrbState("listening");
      // Simulate voice input capture (in real app, this would be MediaRecorder)
      setTimeout(() => {
        setOrbState("idle");
        handleSend("Voice input captured (demo mode)");
      }, 3000);
    }
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Background />
      <FloatingParticles />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          flex: 1,
          maxWidth: "480px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: "40px",
            paddingBottom: "16px",
            paddingLeft: "24px",
            paddingRight: "24px",
            animation: "fadeIn 0.6s ease-out",
          }}
        >
          <h1
            style={{
              fontSize: "26px",
              fontWeight: 700,
              marginBottom: "4px",
              letterSpacing: "-0.02em",
              background: "linear-gradient(135deg, #e0e7ff 0%, #a5b4fc 50%, #818cf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              margin: 0,
            }}
          >
            Voice Assistant
          </h1>
          <p
            style={{
              fontSize: "12px",
              color: "rgba(255,255,255,0.35)",
              letterSpacing: "0.04em",
              marginBottom: "16px",
              margin: "4px 0 16px",
            }}
          >
            Conversational AI with voice
          </p>
          {status && (
            <StatusIndicator
              online={status.profile !== "offline"}
              stt={status.stt || "whisper_local"}
              llm={status.llm || "ollama"}
              tts={status.tts || "pyttsx3"}
            />
          )}
        </div>

        {/* Orb */}
        <div style={{ display: "flex", justifyContent: "center", padding: "24px 0" }}>
          <VoiceOrb state={orbState} onClick={handleMic} />
        </div>

        {/* Divider */}
        <div
          style={{
            margin: "0 24px 16px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.25), transparent)",
          }}
        />

        {/* Chat */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "0 20px 8px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {messages.length === 0 ? (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center", color: "rgba(255,255,255,0.4)" }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>💬</div>
                <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>Start a conversation</h2>
                <p style={{ fontSize: "13px" }}>Tap the orb to speak or type a message</p>
              </div>
            </div>
          ) : (
            <>
              {messages.map((m) => (
                <ChatBubble key={m.id} message={m.text} isUser={m.isUser} isError={m.isError} />
              ))}
              {isTyping && <TypingIndicator />}
            </>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <InputBar onSend={handleSend} onMicToggle={handleMic} isListening={orbState === "listening"} loading={loading} />
      </div>

      <style>{`
        @keyframes ambientOrb1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, 20px); }
        }
        @keyframes ambientOrb2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-25px, -30px); }
        }
        @keyframes floatUp {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-110vh) translateX(var(--dx));
            opacity: 0;
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default App;
