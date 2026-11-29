
"use client";

import { useState } from "react";
import { MessageCircle, X, Send, Sparkles, Bot } from "lucide-react";

type Message = {
  role: "assistant" | "user";
  text: string;
};

const suggestions = [
  "Show me rooms within my budget",
  "What facilities are available?",
  "Where are your hostels located?",
  "How can my parents schedule a visit?",
];

export default function AashaConcierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! I'm Aasha, your hostel assistant. ✨ How can I help you find your perfect stay?",
    },
  ]);

  function sendMessage(text = message) {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: text.trim() },
      {
        role: "assistant",
        text: "Thanks for asking! I'm getting ready to help you with Aasha Hostels. Our AI assistant will be connected to verified hostel information soon.",
      },
    ]);
    setMessage("");
  }

  const styles: Record<string, React.CSSProperties> = {
    trigger: {
      position: "fixed", right: 28, bottom: 28, zIndex: 10001,
      display: "flex", alignItems: "center", gap: 10,
      padding: "15px 22px", border: "1px solid #47634a",
      borderRadius: 50, background: "#123c2d", color: "#d7ff48",
      fontSize: 13, fontWeight: 700, cursor: "pointer",
      boxShadow: "0 10px 35px #0c2c2140",
    },
    window: {
      position: "fixed", right: 28, bottom: 92, zIndex: 10000,
      width: 370, height: 540, maxHeight: "calc(100dvh - 120px)",
      display: "flex", flexDirection: "column", overflow: "hidden",
      borderRadius: 20, border: "1px solid #dce3d7",
      background: "#f7f6ef", color: "#26372d",
      boxShadow: "0 24px 80px #0c2c2140",
      fontFamily: "Arial, sans-serif",
    },
    header: {
      display: "flex", alignItems: "center", gap: 12,
      padding: 18, background: "#123c2d", color: "white",
    },
    avatar: {
      width: 42, height: 42, borderRadius: 13,
      display: "grid", placeItems: "center",
      background: "#d7ff48", color: "#123c2d",
      flexShrink: 0,
    },
    messages: {
      flex: 1, minHeight: 0, padding: 17,
      overflowY: "auto",
    },
    suggestions: {
      display: "flex", flexDirection: "column", gap: 9,
      paddingLeft: 25, marginTop: 12,
    },
    inputArea: {
      display: "flex", alignItems: "center", gap: 8,
      padding: 12, background: "white",
      borderTop: "1px solid #e4e8df",
    },
    input: {
      flex: 1, minWidth: 0, border: 0, outline: "none",
      padding: 12, fontSize: 13, color: "#123c2d",
      background: "transparent",
    },
    send: {
      width: 42, height: 42, border: 0, borderRadius: 12,
      background: "#123c2d", color: "#d7ff48",
      display: "grid", placeItems: "center", cursor: "pointer",
    },
  };

  return (
    <>
      {isOpen && (
        <div style={styles.window}>
          <div style={styles.header}>
            <div style={styles.avatar}><Sparkles size={21} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700 }}>Aasha Concierge</div>
              <div style={{ fontSize: 11, color: "#c5d5c7", marginTop: 5 }}>
                <span style={{ color: "#d7ff48" }}>● </span>
                Your stay, simplified
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              style={{ border: 0, background: "transparent", color: "white", cursor: "pointer" }}
            >
              <X size={21} />
            </button>
          </div>

          <div style={styles.messages}>
            {messages.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                  justifyContent: item.role === "user" ? "flex-end" : "flex-start",
                  marginBottom: 14,
                }}
              >
                {item.role === "assistant" && (
                  <Bot size={17} color="#527b3b" style={{ marginTop: 10, flexShrink: 0 }} />
                )}
                <p style={{
                  maxWidth: "85%", margin: 0, padding: "12px 14px",
                  borderRadius: item.role === "user" ? "14px 4px 14px 14px" : "4px 14px 14px 14px",
                  background: item.role === "user" ? "#123c2d" : "white",
                  color: item.role === "user" ? "white" : "#26372d",
                  fontSize: 13, lineHeight: 1.6,
                  boxShadow: "0 3px 12px #00000008",
                }}>
                  {item.text}
                </p>
              </div>
            ))}

            {messages.length === 1 && (
              <div style={styles.suggestions}>
                <span style={{ fontSize: 9, letterSpacing: 1.5, color: "#899486", fontWeight: 700 }}>
                  QUICK QUESTIONS
                </span>
                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => sendMessage(item)}
                    style={{
                      padding: "10px 12px", border: "1px solid #dce3d7",
                      borderRadius: 30, background: "transparent",
                      color: "#244b36", fontSize: 11,
                      textAlign: "left", cursor: "pointer",
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            style={styles.inputArea}
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              style={styles.input}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me anything..."
            />
            <button type="submit" style={styles.send} aria-label="Send message">
              <Send size={18} />
            </button>
          </form>

          <div style={{
            padding: 9, textAlign: "center", background: "white",
            color: "#929a8e", fontSize: 9, letterSpacing: 1,
          }}>
            AASHA AI · YOUR HOSTEL DISCOVERY COMPANION
          </div>
        </div>
      )}

      <button
        style={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open Aasha Concierge"
      >
        {isOpen ? <X size={21} /> : <MessageCircle size={21} />}
        {!isOpen && "Ask Aasha"}
      </button>
    </>
  );
}
