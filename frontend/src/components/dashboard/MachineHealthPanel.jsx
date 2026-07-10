function MachineHealthPanel() {
  const machines = [
    {
      name: "Boiler Unit",
      health: 96,
    },
    {
      name: "Cooling Pump",
      health: 91,
    },
    {
      name: "Conveyor",
      health: 87,
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
      <h2 className="text-xl font-bold mb-5">
        Machine Health
      </h2>

      <div className="space-y-4">
        {machines.map((machine) => (
          <div key={machine.name}>
            <div className="flex justify-between">
              <span>{machine.name}</span>

              <span>{machine.health}%</span>
            </div>

            <div className="w-full h-2 bg-slate-800 rounded mt-2">
              <div
                className="h-2 bg-green-500 rounded"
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