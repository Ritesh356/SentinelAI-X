import MainLayout from "../../layouts/MainLayout";
import { useSimulation } from "../../context/SimulationContext";
import { scenarios } from "../../data/scenarios";

function Simulation() {
  const { scenario, setScenario } = useSimulation();

  return (
    <MainLayout>

      <h1 className="text-4xl font-bold mb-8">
        Emergency Simulation
      </h1>

      <div className="grid grid-cols-2 gap-6">

        <button
          onClick={() => setScenario(scenarios.normal)}
          className="bg-green-600 p-5 rounded-xl"
        >
          Normal
        </button>

        <button
          onClick={() => setScenario(scenarios.gas)}
          className="bg-red-600 p-5 rounded-xl"
        >
          Gas Leak
        </button>

        <button
          onClick={() => setScenario(scenarios.fire)}
          className="bg-orange-600 p-5 rounded-xl"
        >
          Fire
        </button>

        <button
          onClick={() => setScenario(scenarios.machine)}
          className="bg-yellow-600 p-5 rounded-xl"
        >
          Machine Failure
        </button>

      </div>

      <div className="mt-8 bg-slate-900 rounded-xl p-6">

        <h2 className="text-2xl font-bold">
          Current Scenario
        </h2>

        <p className="mt-4 text-xl">
          {scenario.name}
        </p>

        <p className="mt-2 text-slate-400">
          {scenario.status}
        </p>

        <h1 className="text-6xl font-bold mt-6 text-red-400">
          {scenario.risk}%
        </h1>

      </div>

    </MainLayout>
  );
}

export default Simulation;
