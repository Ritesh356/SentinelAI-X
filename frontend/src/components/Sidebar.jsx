import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  Bot,
  Users,
  FileText,
  Settings,
  ShieldAlert,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    path: "/",
    icon: <LayoutDashboard size={22} />,
  },
  {
    title: "Workers",
    path: "/workers",
    icon: <Users size={22} />,
  },
  {
    title: "Digital Twin",
    path: "/digital-twin",
    icon: <Map size={22} />,
  },
  {
    title: "Simulation",
    path: "/simulation",
    icon: <ShieldAlert size={22} />,
  },
  {
    title: "Reports",
    path: "/reports",
    icon: <FileText size={22} />,
  },
  {
    title: "AI Copilot",
    path: "/copilot",
    icon: <Bot size={22} />,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: <Settings size={22} />,
  },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-slate-900 border-r border-slate-800">

      <div className="p-8 border-b border-slate-800">

        <h1 className="text-3xl font-bold text-cyan-400">
          SentinelAI-X
        </h1>

        <p className="text-slate-400 mt-2">
          Mission Control
        </p>

      </div>

      <nav className="p-4 space-y-2">

        {menuItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 p-4 rounded-xl transition ${
                isActive
                  ? "bg-cyan-500 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            {item.icon}
            <span>{item.title}</span>
          </NavLink>
        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;