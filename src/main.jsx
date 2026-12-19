
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  function sendMessage() {
    if (!message.trim()) return;
    setMessages([...messages, message]);
    setMessage("");
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f7ff",
      fontFamily: "Arial",
      display: "flex",
      flexDirection: "column"
    }}>
      <header style={{
        background: "#1769e0",
        color: "white",
        padding: "22px",
        fontSize: "24px",
        fontWeight: "bold"
      }}>
        Rabban AI
        <div style={{fontSize: "13px", marginTop: "7px"}}>
          Your Smart AI Assistant
        </div>
      </header>

      <main style={{padding: "18px", flex: 1}}>
        <h2>नमस्ते! 👋</h2>
        <p>मैं Rabban AI हूँ। आप क्या जानना चाहते हैं?</p>

        {messages.map((m, i) => (
          <div key={i} style={{
            background: "#1769e0",
            color: "white",
            padding: "13px",
            borderRadius: "14px",
            margin: "12px 0",
            marginLeft: "35px"
          }}>
            {m}
          </div>
        ))}

        <p style={{color: "#68758a", fontSize: "13px"}}>
          AI चैट कनेक्शन अभी जोड़ना बाकी है।
        </p>
      </main>

      <footer style={{
        padding: "15px",
        display: "flex",
        gap: "8px",
        background: "white"
      }}>
        <input
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="अपना मैसेज लिखें..."
          style={{
            flex: 1,
            padding: "14px",
            border: "1px solid #ccd5e5",
            borderRadius: "12px",
            minWidth: 0
          }}
        />
        <button onClick={sendMessage} style={{
          background: "#1769e0",
          color: "white",
          border: "none",
          borderRadius: "12px",
          padding: "12px 18px"
        }}>
          भेजें
        </button>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);



