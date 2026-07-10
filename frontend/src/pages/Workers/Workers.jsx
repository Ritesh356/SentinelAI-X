import MainLayout from "../../layouts/MainLayout";
import WorkerCard from "../../components/workers/WorkerCard";
import WorkerTable from "../../components/workers/WorkerTable";

const workers = [
  {
    id: 1,
    name: "Rahul Singh",
    zone: "Boiler Area",
    heartRate: 82,
    helmet: "ON",
    temperature: 36.7,
    status: "Safe",
  },
  {
    id: 2,
    name: "Aman Kumar",
    zone: "Gas Tank",
    heartRate: 102,
    helmet: "ON",
    temperature: 38.1,
    status: "Warning",
  },
  {
    id: 3,
    name: "Vikas Yadav",
    zone: "Control Room",
    heartRate: 120,
    helmet: "OFF",
    temperature: 39.2,
    status: "Critical",
  },
];

function Workers() {
  return (
    <MainLayout>

      <h1 className="text-4xl font-bold mb-8">
        Worker Monitoring
      </h1>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">

        {workers.map((worker) => (
          <WorkerCard
            key={worker.id}
            worker={worker}
          />
        ))}

      </div>

      <WorkerTable workers={workers} />

    </MainLayout>
  );
}

export default Workers;