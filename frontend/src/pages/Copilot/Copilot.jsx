import MainLayout from "../../layouts/MainLayout";
import { Bot, SendHorizontal } from "lucide-react";

const messages = [
  {
    sender: "AI",
    text: "Welcome to SentinelAI-X. How can I help you today?",
  },
  {
    sender: "User",
    text: "Analyze the current plant risk.",
  },
  {
    sender: "AI",
    text: "Current overall risk is LOW (25%). All systems are operating normally. No critical gas leaks or equipment failures detected.",
  },
];

function Copilot() {
  return (
    <MainLayout>
      <div className="space-y-8">

        <div>
          <h1 className="text-4xl font-bold text-white">
            AI Safety Copilot
          </h1>

          <p className="text-slate-400 mt-2">
            Ask anything about industrial safety, incidents, or predictions.
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl border border-slate-800 h-[600px] flex flex-col">

          <div className="flex items-center gap-3 p-6 border-b border-slate-800">

            <Bot className="text-cyan-400" size={30} />

            <h2 className="text-2xl font-bold">
              SentinelAI Assistant
            </h2>

          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`flex ${
                  msg.sender === "User"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-5 py-4 ${
                    msg.sender === "User"
                      ? "bg-cyan-500 text-white"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  <p className="font-semibold mb-2">
                    {msg.sender}
                  </p>

                  <p>{msg.text}</p>
                </div>
              </div>

            ))}

          </div>

          <div className="border-t border-slate-800 p-5 flex gap-4">

            <input
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-5 py-3 outline-none"
              placeholder="Ask AI about safety..."
            />

            <button className="bg-cyan-500 hover:bg-cyan-600 px-6 rounded-xl">

              <SendHorizontal />

            </button>

          </div>

        </div>

      </div>
    </MainLayout>
  );
}

export default Copilot;