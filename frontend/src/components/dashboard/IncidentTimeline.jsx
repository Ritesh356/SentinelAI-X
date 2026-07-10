import { Clock3 } from "lucide-react";

const timeline = [
  "08:00 - Shift Started",
  "09:05 - Gas Sensor Triggered",
  "09:07 - AI Generated Alert",
  "09:09 - Supervisor Notified",
  "09:15 - Area Evacuated",
];

function IncidentTimeline() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
        <Clock3 />
        Incident Timeline
      </h2>

      <div className="space-y-4">
        {timeline.map((event, index) => (
          <div
            key={index}
            className="border-l-2 border-blue-500 pl-4 py-2"
          >
            {event}
          </div>
        ))}
      </div>
    </div>
  );
}

export default IncidentTimeline;