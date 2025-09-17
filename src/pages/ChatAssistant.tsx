import { useState, useRef, useEffect } from "react";
import "./ChatAssistant.css";
import { FiArrowRight } from "react-icons/fi"; // arrow icon
import { useNavigate } from "react-router-dom";
import Advisors from "./Advisors";  


export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [chatLog ,setChatLog] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom when new message arrives
 useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [chatLog]);

 const handleSend = () => {
  if (!input.trim()) return;

  const userMessage = input.trim().toLowerCase();

  if (userMessage === "hii" || userMessage === "hi" || userMessage === "hello") {
    // Instead of plain text, add an object or special string with options
    setChatLog((prev) => [
      ...prev,
      `🧑‍🌾 You: ${input}`,
      `🤖 Bot: Hello, how can I help you? Please select your query from the options below:\n[Community] [Weather] [Mandi Bhav] [Schemes] [Advisors]`,
    ]);
  } else {
   // setChatLog((prev) => [...prev, `🧑‍🌾 You: ${input}`, `🤖 Bot: Redirecting you to ${input} page...`]);
  }
  setInput("");
};


    const navigate = useNavigate();
  const handleQuickLink = (page: string) => {
   //setChatLog((prev) => [...prev, `🧑‍🌾 You selected: ${page}`, `🤖 Bot: Opening ${page} section...`]);
  // Map page names to route paths
  const pageRoutes: { [key: string]: string } = {
    Community: "/social",
    Weather: "/weather",
    "Mandi Bhav": "/mandi",
      Schemes: "/schemes",
    Advisors: "/advisors",
  };
  const route = pageRoutes[page];
  if (route) navigate(route);
};

  return (
    <div className="chat-assistant">
      {/* Floating button */}
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        💬
      </button>

      {open && (
        <div className="chat-assistant-window">
        <div className="chat-assistant-header">KisaanSathi Assistant</div>

    {/* Scrollable messages container holds quick links and chat messages */}
    <div className="chat-messages">
  {chatLog.map((line, i) => {
    if (line.startsWith("🤖 Bot: Hello")) {
      // Extract options from the message and render as buttons
      return (
        <div key={i}>
          <div>{line.split("\n")[0]}</div>
          <div className="chat-option-buttons">
            {["Community", "Weather", "Mandi Bhav", "Schemes", "Advisors"].map((page) => (
              <button key={page} onClick={() => handleQuickLink(page)}>
                {page}
              </button>
            ))}
          </div>
        </div>
      );
    }
    return <div key={i}>{line}</div>;
  })}
  <div ref={messagesEndRef} />
</div>


    {/* Input box */}
    <div className="chat-box">
      <input
        type="text"
        value={input}
        placeholder="Ask something..."
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />
      <button onClick={handleSend}>
        <FiArrowRight size={18} />
      </button>
    </div>
  </div>
)}

    </div>
  );
}
