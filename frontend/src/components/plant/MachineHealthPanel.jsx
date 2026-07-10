import { Cpu } from "lucide-react";

const machines = [
  { name: "Boiler", health: 96 },
  { name: "Compressor", health: 88 },
  { name: "Generator", health: 91 },
  { name: "Cooling Unit", health: 98 },
];

function MachineHealthPanel() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-6">
        Machine Health
      </h2>

      <div className="space-y-5">

        {machines.map((machine) => (

          <div key={machine.name}>

            <div className="flex justify-between mb-2">

              <div className="flex items-center gap-3">
                <Cpu size={18} />
                <span>{machine.name}</span>
              </div>

              <span>{machine.health}%</span>

            </div>

            <div className="h-3 rounded-full bg-slate-700">

              <div
                className="bg-green-500 h-3 rounded-full"
                style={{ width: `${machine.health}%` }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default MachineHealthPanel;