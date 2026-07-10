import { User } from "lucide-react";

function WorkerMarker({ top = "420px", left = "560px", name = "Worker 1" }) {
  return (
    <div
      className="absolute flex flex-col items-center gap-1"
      style={{ top, left }}
    >
      <div className="bg-yellow-500 text-black rounded-full p-2 shadow-lg">
        <User size={20} />
      </div>
      <span className="text-white text-xs bg-black/60 px-2 py-0.5 rounded">
        {name}
      </span>
    </div>
  );
}

export default WorkerMarker;