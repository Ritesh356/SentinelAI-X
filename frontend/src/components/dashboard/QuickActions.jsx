import {
  Play,
  Siren,
  Phone,
  FileWarning,
} from "lucide-react";

function QuickActions() {
  const actions = [
    {
      title: "Start Simulation",
      icon: <Play size={20} />,
    },
    {
      title: "Emergency Alarm",
      icon: <Siren size={20} />,
    },
    {
      title: "Call Supervisor",
      icon: <Phone size={20} />,
    },
    {
      title: "Generate Report",
      icon: <FileWarning size={20} />,
    },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-6">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {actions.map((action) => (
          <button
            key={action.title}
            className="bg-slate-800 hover:bg-blue-600 transition rounded-xl p-5 flex flex-col items-center gap-3"
          >
            {action.icon}

            <span>{action.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;