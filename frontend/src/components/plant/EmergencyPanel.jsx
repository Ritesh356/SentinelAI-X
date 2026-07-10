import { Siren, PhoneCall, ShieldAlert } from "lucide-react";

function EmergencyPanel() {
  return (
    <div className="bg-red-900/20 border border-red-500 rounded-2xl p-6">

      <h2 className="text-2xl font-bold text-red-400 flex items-center gap-2">
        <Siren />
        Emergency Controls
      </h2>

      <div className="grid grid-cols-2 gap-4 mt-6">

        <button className="bg-red-600 hover:bg-red-700 rounded-xl py-3">
          Shutdown Plant
        </button>

        <button className="bg-orange-600 hover:bg-orange-700 rounded-xl py-3">
          Evacuate
        </button>

        <button className="bg-blue-600 hover:bg-blue-700 rounded-xl py-3 flex justify-center items-center gap-2">
          <PhoneCall size={18} />
          Call Team
        </button>

        <button className="bg-purple-600 hover:bg-purple-700 rounded-xl py-3 flex justify-center items-center gap-2">
          <ShieldAlert size={18} />
          Safety Mode
        </button>

      </div>

    </div>
  );
}

export default EmergencyPanel;