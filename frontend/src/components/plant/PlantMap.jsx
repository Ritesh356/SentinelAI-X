import { Factory, Flame, Droplets, Cpu } from "lucide-react";

import PlantObject from "./PlantObject";
import HazardZone from "./HazardZone";
import WorkerMarker from "./WorkerMarkers";


function PlantMap() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold text-white">
          Digital Twin
        </h2>

        <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-lg text-sm">
          LIVE
        </span>

      </div>

      <div className="relative h-[650px] rounded-xl bg-slate-950 overflow-hidden">

        {/* Background Grid */}

        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right,#475569 1px,transparent 1px),
              linear-gradient(to bottom,#475569 1px,transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Factory */}

        <PlantObject
          title="Factory"
          color="bg-blue-600"
          top="60px"
          left="80px"
          icon={<Factory size={36} />}
        />

        {/* Boiler */}

        <PlantObject
          title="Boiler"
          color="bg-red-600"
          top="120px"
          left="500px"
          icon={<Flame size={36} />}
        />

        {/* Gas Tank */}

        <PlantObject
          title="Gas Tank"
          color="bg-cyan-600"
          top="400px"
          left="180px"
          icon={<Droplets size={36} />}
        />

        {/* Sensor Hub */}

        <PlantObject
          title="Sensor Hub"
          color="bg-green-600"
          top="330px"
          left="560px"
          icon={<Cpu size={36} />}
        />

        {/* Hazard Area */}

        <HazardZone />

        {/* Worker */}

        <WorkerMarker />

      </div>

    </div>
  );
}

export default PlantMap;