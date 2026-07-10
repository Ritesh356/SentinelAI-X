import { Camera } from "lucide-react";

const cameras = [
  { id: 1, name: "Gate A", status: "Online" },
  { id: 2, name: "Boiler Room", status: "Online" },
  { id: 3, name: "Tank Area", status: "Warning" },
  { id: 4, name: "Control Room", status: "Online" },
];

function CCTVGrid() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Camera />
        CCTV Monitoring
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {cameras.map((camera) => (
          <div
            key={camera.id}
            className="bg-slate-800 rounded-xl h-40 flex flex-col items-center justify-center"
          >
            <Camera size={40} className="text-gray-400" />

            <p className="mt-4 font-semibold">{camera.name}</p>

            <span
              className={`text-sm ${
                camera.status === "Online"
                  ? "text-green-400"
                  : "text-yellow-400"
              }`}
            >
              {camera.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CCTVGrid;