
import React, { useState, useEffect, useRef } from "react";


const EmbeddableChatWidget = ({ 
  orgId, 
  ticketId, 
  leadId, 
  userId = "user123",
  wsUrl = "ws://localhost:8080",
  position = "bottom-right",
  primaryColor = "#2563eb",
  title = "Chat Support"
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef(null);

  // Position styles based on prop
  const getPositionStyles = () => {
    const baseStyles = {
      position: "fixed",
      zIndex: 9999,
    };

    switch (position) {
      case "bottom-left":
        return { ...baseStyles, bottom: "20px", left: "20px" };
      case "top-right":
        return { ...baseStyles, top: "20px", right: "20px" };
      case "top-left":
        return { ...baseStyles, top: "20px", left: "20px" };
      default: // bottom-right
        return { ...baseStyles, bottom: "20px", right: "20px" };
    }
  };

  useEffect(() => {
    if (isOpen && !ws.current) {
      connectWebSocket();
    }
    
    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [isOpen]);

  const connectWebSocket = () => {
    // Include organization, ticket, lead, and user info in WebSocket URL
    const socketUrl = `${wsUrl}?orgId=${orgId}&ticketId=${ticketId}&leadId=${leadId}&userId=${userId}`;
    
    ws.current = new WebSocket(socketUrl);

    ws.current.onopen = () => {
      setIsConnected(true);
      // Send initial connection message with context
      const connectMsg = {
        type: "connect",
        orgId,
        ticketId,
        leadId,
        userId,
        timestamp: new Date().toISOString(),
      };
      ws.current.send(JSON.stringify(connectMsg));
    };

    ws.current.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      setMessages((prev) => [...prev, msg]);
    };

    ws.current.onclose = () => {
      setIsConnected(false);
      ws.current = null;
    };

    ws.current.onerror = (error) => {
      console.error("WebSocket error:", error);
      setIsConnected(false);
    };
  };

  const sendMessage = () => {
    if (input.trim() && ws.current && isConnected) {
      const newMsg = {
        type: "message",
        sender: "customer",
        text: input,
        orgId,
        ticketId,
        leadId,
        userId,
        timestamp: new Date().toISOString(),
      };

      ws.current.send(JSON.stringify(newMsg));
      setMessages((prev) => [...prev, newMsg]);
      setInput("");
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div style={getPositionStyles()}>
      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            width: "320px",
            height: "480px",
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
            display: "flex",
            flexDirection: "column",
            marginBottom: "80px",
            overflow: "hidden",
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: primaryColor,
              color: "white",
              padding: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "600" }}>
                {title}
              </h3>
              <p style={{ margin: 0, fontSize: "12px", opacity: 0.9 }}>
                {isConnected ? "Connected" : "Connecting..."}
              </p>
            </div>
            <button
              onClick={toggleChat}
              style={{
                background: "none",
                border: "none",
                color: "white",
                fontSize: "20px",
                cursor: "pointer",
                padding: "4px",
              }}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: "16px",
              overflowY: "auto",
              backgroundColor: "#f9fafb",
            }}
          >
            {messages.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  color: "#6b7280",
                  fontSize: "14px",
                  marginTop: "20px",
                }}
              >
                Welcome! How can we help you today?
              </div>
            )}
            
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: msg.sender === "customer" ? "flex-end" : "flex-start",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    padding: "8px 12px",
                    borderRadius: "16px",
                    backgroundColor: msg.sender === "customer" ? primaryColor : "#e5e7eb",
                    color: msg.sender === "customer" ? "white" : "#374151",
                    maxWidth: "80%",
                    fontSize: "14px",
                    lineHeight: "1.4",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div
            style={{
              padding: "16px",
              borderTop: "1px solid #e5e7eb",
              backgroundColor: "white",
            }}
          >
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="text"
                value={input}
                placeholder="Type your message..."
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                disabled={!isConnected}
                style={{
                  flex: 1,
                  padding: "10px 12px",
                  border: "1px solid #d1d5db",
                  borderRadius: "20px",
                  outline: "none",
                  fontSize: "14px",
                }}
              />
              <button
                onClick={sendMessage}
                disabled={!isConnected || !input.trim()}
                style={{
                  backgroundColor: primaryColor,
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  cursor: isConnected && input.trim() ? "pointer" : "not-allowed",
                  opacity: isConnected && input.trim() ? 1 : 0.6,
                  fontSize: "16px",
                }}
              >
                ↑
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Toggle Button */}
      <button
        onClick={toggleChat}
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: primaryColor,
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: "24px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "transform 0.2s ease",
        }}
        onMouseOver={(e) => (e.target.style.transform = "scale(1.1)")}
        onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
      >
        {isOpen ? "✕" : "💬"}
      </button>
    </div>
  );
};

export default EmbeddableChatWidget;