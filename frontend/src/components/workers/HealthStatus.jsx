function HealthStatus() {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">

      <h2 className="text-2xl font-bold">
        Health Summary
      </h2>

      <div className="space-y-5 mt-6">

        <Bar
          title="Healthy Workers"
          value={95}
          color="bg-green-500"
        />

        <Bar
          title="PPE Compliance"
          value={90}
          color="bg-blue-500"
        />

        <Bar
          title="Fatigue Index"
          value={18}
          color="bg-yellow-500"
        />

      </div>

    </div>
  );
}

function Bar({ title, value, color }) {
  return (
    <div>

      <div className="flex justify-between">

        <span>{title}</span>

        <span>{value}%</span>

      </div>

      <div className="bg-slate-700 rounded-full h-3 mt-2">

        <div
          style={{ width: `${value}%` }}
          className={`${color} h-3 rounded-full`}
        />

      </div>

    </div>
  );
}

export default HealthStatus;