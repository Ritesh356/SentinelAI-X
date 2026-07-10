import {
  Factory,
  Flame,
  User,
  Radio,
  Truck,
} from "lucide-react";

function PlantMap() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Digital Twin Factory
          </h2>

          <p className="text-slate-400">
            Live Industrial Layout
          </p>
        </div>

        <div className="text-green-400 animate-pulse">
          ● LIVE
        </div>

      </div>

      {/* Plant */}

      <div className="relative h-[600px] rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">

        {/* Tank */}

        <div className="absolute left-10 top-10 w-32 h-32 bg-cyan-700 rounded-xl flex flex-col items-center justify-center">

          <Factory size={40} />

          <p className="mt-2 font-semibold">
            Tank A
          </p>

        </div>

        {/* Boiler */}

        <div className="absolute right-10 top-10 w-36 h-32 bg-orange-600 rounded-xl flex flex-col items-center justify-center">

          <Flame size={40} />

          <p className="mt-2 font-semibold">
            Boiler
          </p>

        </div>

        {/* Worker */}

        <div className="absolute left-56 bottom-24">

          <div className="animate-bounce">

            <User
              size={42}
              className="text-green-400"
            />

          </div>

          <p className="text-xs text-center mt-2">
            Worker 12
          </p>

        </div>

        {/* Sensor */}

        <div className="absolute right-48 bottom-20">

          <Radio
            size={34}
            className="text-blue-400 animate-pulse"
          />

          <p className="text-xs mt-2">
            Gas Sensor
          </p>

        </div>

        {/* Forklift */}

        <div className="absolute left-96 top-72">

          <Truck
            size={42}
            className="text-yellow-400"
          />

          <p className="text-xs mt-2">
            Forklift
          </p>

        </div>

        {/* Pipeline */}

        <div className="absolute top-24 left-40 w-80 h-2 bg-cyan-500 rounded-full"></div>

        <div className="absolute top-72 left-96 h-36 w-2 bg-cyan-500 rounded-full"></div>

        {/* Hazard Zone */}

        <div className="absolute bottom-16 right-20 w-44 h-44 rounded-full border-4 border-red-500 bg-red-500/20 animate-pulse flex items-center justify-center">

          <p className="text-red-400 font-bold">
            Hazard Zone
          </p>

        </div>

      </div>

    </div>
  );
}

export default PlantMap;