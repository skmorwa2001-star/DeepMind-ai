
import {
  LayoutDashboard,
  Database,
  BarChart3,
  BrainCircuit,
  MessageSquare,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

interface SidebarProps {
  onClose?: () => void;
}

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Datasets", path: "/datasets", icon: Database },
  { name: "Analysis", path: "/analysis", icon: BarChart3 },
  { name: "AI Insights", path: "/insights", icon: BrainCircuit },
  { name: "AI Chat", path: "/chat", icon: MessageSquare },
];

const Sidebar = ({ onClose }: SidebarProps) => {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-[#111827] text-slate-300">

      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-800 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
          <BarChart3 size={20} strokeWidth={2} />
        </div>

        <div>
          <h1 className="text-base font-semibold tracking-tight text-white">
            DataMind<span className="text-blue-400">.AI</span>
          </h1>
          <p className="text-[10px] font-medium tracking-wider text-slate-500">
            ANALYTICS PLATFORM
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-3 py-6">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Workspace
        </p>

        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={18}
                      strokeWidth={1.8}
                      className={
                        isActive
                          ? "text-blue-400"
                          : "text-slate-500 group-hover:text-slate-300"
                      }
                    />
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-slate-800 p-3">
        <NavLink
          to="/settings"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-slate-800 text-white"
                : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
            }`
          }
        >
          <Settings size={18} strokeWidth={1.8} />
          Settings
        </NavLink>

        <div className="mt-4 border-t border-slate-800 px-3 pt-3">
          <p className="text-[11px] text-slate-500">
            © 2026 DataMind-AI
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
