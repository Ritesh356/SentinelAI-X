import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";

function AICopilot() {
  const [messages, setMessages] = useState([
    {
      sender: "AI",
      text: "Hello! I am SentinelAI Assistant. Ask me anything about plant safety.",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "You",
      text: input,
    };

    let aiReply = {
      sender: "AI",
      text: "System operating normally.",
    };

    if (input.toLowerCase().includes("gas")) {
      aiReply.text =
        "Gas level is within safe limits. No leakage detected.";
    } else if (input.toLowerCase().includes("risk")) {
      aiReply.text =
        "Current plant risk is LOW. Continue monitoring.";
    } else if (input.toLowerCase().includes("worker")) {
      aiReply.text =
        "148 workers detected. All are inside safe zones.";
    }

    setMessages((prev) => [...prev, userMessage, aiReply]);
    setInput("");
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-6">AI Copilot</h1>

      <div className="bg-slate-900 rounded-xl p-5 h-[500px] flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`p-3 rounded-xl ${
                msg.sender === "AI"
                  ? "bg-slate-800"
                  : "bg-blue-600"
              }`}
            >
              <b>{msg.sender}:</b> {msg.text}
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI..."
            className="flex-1 rounded-lg bg-slate-800 px-4 py-3 outline-none"
          />

          <button
            onClick={sendMessage}
            className="bg-blue-600 px-6 rounded-lg"
          >
            Send
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

export default AICopilot;