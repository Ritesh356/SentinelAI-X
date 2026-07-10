import { Cpu } from "lucide-react";

const sensors = [
  { name: "Gas Sensor", value: "Normal" },
  { name: "Temperature", value: "34°C" },
  { name: "Pressure", value: "2.3 Bar" },
  { name: "Humidity", value: "58%" },
];

function SensorPanel() {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">

      <h2 className="text-2xl font-bold mb-6">
        Live Sensors
      </h2>

      <div className="space-y-4">

        {sensors.map((sensor) => (
          <div
            key={sensor.name}
            className="flex justify-between items-center bg-slate-950 rounded-xl p-4"
          >
            <div className="flex items-center gap-3">
              <Cpu className="text-cyan-400" />
              <span>{sensor.name}</span>
            </div>

            <span className="text-green-400 font-semibold">
              {sensor.value}
            </span>
          </div>
        ))}

      </div>

    </div>
  );
}

export default SensorPanel;