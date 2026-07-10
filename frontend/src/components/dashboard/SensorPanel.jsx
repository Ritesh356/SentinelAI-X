function SensorPanel() {
  const sensors = [
    { name: "Gas Sensor", value: "Normal", color: "text-green-400" },
    { name: "Temperature", value: "34°C", color: "text-cyan-400" },
    { name: "Humidity", value: "56%", color: "text-blue-400" },
    { name: "Pressure", value: "1.02 Bar", color: "text-yellow-400" },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
      <h2 className="text-xl font-bold mb-5">Live Sensors</h2>

      <div className="space-y-4">
        {sensors.map((sensor) => (
          <div
            key={sensor.name}
            className="flex justify-between border-b border-slate-800 pb-2"
          >
            <span>{sensor.name}</span>

            <span className={sensor.color}>{sensor.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SensorPanel;