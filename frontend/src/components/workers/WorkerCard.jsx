import WorkerStatusBadge from "./WorkerStatusBadge";

function WorkerCard({ worker }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-xl font-bold text-white">
        {worker.name}
      </h2>

      <div className="space-y-2 mt-5">

        <p>Zone : {worker.zone}</p>

        <p>Heart Rate : {worker.heartRate} BPM</p>

        <p>Helmet : {worker.helmet}</p>

        <p>Temperature : {worker.temperature}°C</p>

        <WorkerStatusBadge status={worker.status} />

      </div>

    </div>
  );
}

export default WorkerCard;