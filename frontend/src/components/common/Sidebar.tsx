
import {
  LayoutDashboard,
  Database,
  BarChart3,
  BrainCircuit,
  MessageSquare,
  Settings,
  Sparkles,
  ChevronRight,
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
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-[#0B1120] px-4 py-6 text-white">

      {/* Logo */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
          <BarChart3 size={23} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight">
            DataMind<span className="text-blue-400">.AI</span>
          </h1>
          <p className="text-[10px] tracking-widest text-slate-500">
            INTELLIGENT ANALYTICS
          </p>
        </div>
      </div>

      {/* Workspace */}
      <div className="mb-3 px-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">
          Workspace
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-900/30"
                    : "text-slate-400 hover:bg-slate-800/80 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <Icon
                      size={19}
                      className={
                        isActive
                          ? "text-white"
                          : "text-slate-400 group-hover:text-blue-400"
                      }
                    />
                    <span>{item.name}</span>
                  </div>

                  {isActive && (
                    <ChevronRight size={16} className="text-blue-100" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* AI Workspace Card */}
      <div className="mt-auto">
        <div className="mb-5 rounded-xl border border-slate-700 bg-slate-800/60 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles size={17} className="text-blue-400" />
            <span className="text-sm font-semibold text-white">
              AI Workspace
            </span>
          </div>

          <p className="text-xs leading-5 text-slate-400">
            Transform your data into meaningful insights.
          </p>
        </div>

        {/* Settings */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`
          }
        >
          <Settings size={19} />
          Settings
        </NavLink>

        <div className="mt-5 border-t border-slate-800 pt-4">
          <p className="px-3 text-xs text-slate-500">
            DataMind.AI © 2026
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
