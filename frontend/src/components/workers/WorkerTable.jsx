import WorkerStatusBadge from "./WorkerStatusBadge";

function WorkerTable({ workers }) {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">

      <table className="w-full">

        <thead className="bg-slate-800">

          <tr>

            <th className="p-4 text-left">Name</th>

            <th>Zone</th>

            <th>Heart Rate</th>

            <th>Helmet</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {workers.map((worker) => (

            <tr
              key={worker.id}
              className="border-t border-slate-800"
            >

              <td className="p-4">{worker.name}</td>

              <td>{worker.zone}</td>

              <td>{worker.heartRate}</td>

              <td>{worker.helmet}</td>

              <td>
                <WorkerStatusBadge
                  status={worker.status}
                />
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default WorkerTable;