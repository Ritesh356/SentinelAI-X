import { BrainCircuit, TriangleAlert, ShieldCheck } from "lucide-react";
import { useSimulation } from "../../context/SimulationContext";

function AIPredictionPanel() {
  const { scenario } = useSimulation();

  const getPrediction = () => {
    switch (scenario.name) {
      case "Gas Leak":
        return {
          icon: <TriangleAlert size={28} />,
          color: "text-red-400",
          title: "Gas Leak Detected",
          recommendation:
            "Evacuate nearby workers and activate ventilation immediately.",
        };

      case "Fire Alert":
        return {
          icon: <TriangleAlert size={28} />,
          color: "text-orange-400",
          title: "Fire Emergency",
          recommendation:
            "Trigger fire suppression system and isolate power supply.",
        };

      case "Machine Failure":
        return {
          icon: <TriangleAlert size={28} />,
          color: "text-yellow-400",
          title: "Machine Failure",
          recommendation:
            "Stop the machine and schedule immediate maintenance.",
        };

      default:
        return {
          icon: <ShieldCheck size={28} />,
          color: "text-green-400",
          title: "Plant Safe",
          recommendation:
            "All monitored systems are operating within safe limits.",
        };
    }
  };

  const data = getPrediction();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <div className="flex items-center gap-3 mb-5">
        <BrainCircuit className="text-cyan-400" />
        <h2 className="text-xl font-bold">
          AI Prediction
        </h2>
      </div>

      <div className={`flex items-center gap-3 ${data.color}`}>
        {data.icon}
        <h3 className="text-lg font-semibold">
          {data.title}
        </h3>
      </div>

      <p className="mt-5 text-slate-300">
        {data.recommendation}
      </p>

    </div>
  );
}

export default AIPredictionPanel;