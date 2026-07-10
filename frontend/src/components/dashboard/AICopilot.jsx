import { Bot, SendHorizontal } from "lucide-react";

function AICopilot() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">

      <div className="flex items-center gap-3 mb-6">

        <Bot className="text-cyan-400" size={30} />

        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Safety Copilot
          </h2>

          <p className="text-slate-400">
            Multi-Agent Industrial Assistant
          </p>
        </div>

      </div>

      <div className="space-y-4">

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
          <p className="text-cyan-400 font-semibold">AI</p>

          <p className="text-slate-300 mt-2">
            Gas concentration has increased by 18%.
            Recommend immediate inspection of Zone A.
          </p>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
          <p className="text-cyan-400 font-semibold">AI</p>

          <p className="text-slate-300 mt-2">
            Crane #3 maintenance overdue.
            Failure probability is 72%.
          </p>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
          <p className="text-cyan-400 font-semibold">AI</p>

          <p className="text-slate-300 mt-2">
            PPE compliance today is 98%.
            No major violation detected.
          </p>
        </div>

      </div>

      <div className="mt-6 flex gap-3">

        <input
          type="text"
          placeholder="Ask AI..."
          className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none"
        />

        <button
          className="bg-cyan-500 hover:bg-cyan-600 rounded-xl px-5"
        >
          <SendHorizontal />
        </button>

      </div>

    </div>
  );
}

export default AICopilot;