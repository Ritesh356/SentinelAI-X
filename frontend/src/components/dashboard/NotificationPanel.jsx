import { Bell, AlertTriangle, ShieldCheck } from "lucide-react";

const notifications = [
  {
    id: 1,
    icon: <AlertTriangle size={18} className="text-red-400" />,
    title: "Gas Leak Detected",
    time: "2 min ago",
  },
  {
    id: 2,
    icon: <Bell size={18} className="text-yellow-400" />,
    title: "Worker Entered Restricted Zone",
    time: "8 min ago",
  },
  {
    id: 3,
    icon: <ShieldCheck size={18} className="text-green-400" />,
    title: "All Emergency Exits Verified",
    time: "15 min ago",
  },
];

function NotificationPanel() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-6">
        Notifications
      </h2>

      <div className="space-y-5">
        {notifications.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b border-slate-800 pb-3"
          >
            <div className="flex items-center gap-3">
              {item.icon}

              <div>
                <p className="font-medium">
                  {item.title}
                </p>

                <p className="text-xs text-gray-400">
                  {item.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotificationPanel;