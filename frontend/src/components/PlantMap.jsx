import { Factory, Flame, Droplets, Cpu } from "lucide-react";

import PlantObject from "./PlantObject";
import HazardZone from "./HazardZone";
import WorkerMarker from "./WorkerMarker";

function PlantMap() {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">

      <h2 className="text-2xl font-bold mb-6">
        Digital Twin
      </h2>

      <div className="relative h-[650px] rounded-xl bg-slate-950 overflow-hidden">

        {/* Grid Background */}

        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right,#334155 1px,transparent 1px),
              linear-gradient(to bottom,#334155 1px,transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Factory */}

        <PlantObject
          title="Factory"
          color="bg-blue-600"
          top="60px"
          left="70px"
          icon={<Factory size={38} />}
        />

        {/* Boiler */}

        <PlantObject
          title="Boiler"
          color="bg-red-600"
          top="120px"
          left="460px"
          icon={<Flame size={38} />}
        />

        {/* Gas Tank */}

        <PlantObject
          title="Gas Tank"
          color="bg-cyan-600"
          top="360px"
          left="170px"
          icon={<Droplets size={38} />}
        />

        {/* Sensor */}

        <PlantObject
          title="Sensor Hub"
          color="bg-green-600"
          top="300px"
          left="520px"
          icon={<Cpu size={38} />}
        />

        {/* Hazard */}

        <HazardZone />

        {/* Worker */}

        <WorkerMarker />

      </div>

    </div>
  );
}

export default PlantMap;