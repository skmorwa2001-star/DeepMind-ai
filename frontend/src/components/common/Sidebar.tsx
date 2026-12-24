
import {
  LayoutDashboard,
  Database,
  BarChart3,
  BrainCircuit,
  MessageSquare,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Datasets", path: "/datasets", icon: Database },
  { name: "Analysis", path: "/analysis", icon: BarChart3 },
  { name: "AI Insights", path: "/insights", icon: BrainCircuit },
  { name: "AI Chat", path: "/chat", icon: MessageSquare },
];

const Sidebar = () => {
  return (
    <aside className="flex min-h-screen w-64 flex-col bg-slate-950 p-5 text-white">

      <h1 className="mb-10 text-2xl font-bold">
        DataMind<span className="text-blue-400">.AI</span>
      </h1>

      <p className="mb-3 text-xs uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <Settings size={19} />
          Settings
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
