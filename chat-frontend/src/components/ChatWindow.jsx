import React, { useState, useEffect, useRef } from "react";

const ChatWindow = ({ userType, wsUrl }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const ws = useRef(null);

  useEffect(() => {

    // Connect to WebSocket
    ws.current = new WebSocket(wsUrl);

    ws.current.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      setMessages((prev) => [...prev, msg]);
    };

    return () => {
      ws.current.close();
    };
  }, [wsUrl]);

  const sendMessage = () => {
    if (input.trim()) {
      const newMsg = {
        sender: userType,
        text: input,
        timestamp: new Date().toISOString(),
      };

      ws.current.send(JSON.stringify(newMsg));
      setMessages((prev) => [...prev, newMsg]);
      setInput("");
    }
  };

  return (
    <div style={{ width: "320px", border: "1px solid #ccc", borderRadius: "8px", display: "flex", flexDirection: "column" }}>
      {/* Messages */}
      <div style={{ flex: 1, padding: "10px", overflowY: "auto", height: "400px" }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.sender === "employee" ? "flex-end" : "flex-start",
              marginBottom: "6px",
            }}
          >
            <div
              style={{
                padding: "8px 12px",
                borderRadius: "12px",
                background: msg.sender === "employee" ? "#2563eb" : "#e5e7eb",
                color: msg.sender === "employee" ? "white" : "black",
                maxWidth: "70%",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: "flex", borderTop: "1px solid #ddd" }}>
        <input
          type="text"
          value={input}
          placeholder="Type a message..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          style={{ flex: 1, padding: "8px", border: "none", outline: "none" }}
        />
        <button
          onClick={sendMessage}
          style={{ background: "#2563eb", color: "white", padding: "8px 16px", border: "none" }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
