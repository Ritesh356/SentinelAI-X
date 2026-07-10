import { useDispatch } from "react-redux";

import {
  normal,
  gasLeak,
  fire,
  explosion,
} from "../../store/simulationSlice";

function SimulationPanel() {
  const dispatch = useDispatch();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold text-white mb-6">
        Simulation Engine
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <button
          onClick={() => dispatch(normal())}
          className="bg-green-600 hover:bg-green-700 rounded-xl p-4"
        >
          Normal
        </button>

        <button
          onClick={() => dispatch(gasLeak())}
          className="bg-yellow-500 hover:bg-yellow-600 rounded-xl p-4"
        >
          Gas Leak
        </button>

        <button
          onClick={() => dispatch(fire())}
          className="bg-orange-600 hover:bg-orange-700 rounded-xl p-4"
        >
          Fire
        </button>

        <button
          onClick={() => dispatch(explosion())}
          className="bg-red-600 hover:bg-red-700 rounded-xl p-4"
        >
          Explosion
        </button>

      </div>

    </div>
  );
}

export default SimulationPanel;