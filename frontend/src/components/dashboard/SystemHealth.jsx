const systems = [
  { name: "Gas Sensors", health: 98 },
  { name: "AI Engine", health: 95 },
  { name: "Emergency Alarm", health: 100 },
  { name: "Network", health: 92 },
];

function SystemHealth() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-6">
        System Health
      </h2>

      <div className="space-y-5">
        {systems.map((system) => (
          <div key={system.name}>
            <div className="flex justify-between mb-2">
              <span>{system.name}</span>
              <span>{system.health}%</span>
            </div>

            <div className="bg-slate-800 h-2 rounded-full">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${system.health}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SystemHealth;