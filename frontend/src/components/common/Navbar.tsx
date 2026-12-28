
import {
  Bell,
  UserCircle,
  Search,
  ChevronDown,
  Sparkles,
} from "lucide-react";

const Navbar = () => {
  return (
      <header className="relative z-30 flex h-[76px] shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      {/* Workspace Title */}
      <div>
        <h2 className="text-lg font-bold tracking-tight text-slate-900">
          Analytics Workspace
        </h2>

        <p className="hidden text-xs text-slate-500 sm:block">
          Manage and understand your data
        </p>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3 sm:gap-5">

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
          <Search size={17} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search workspace..."
            className="w-40 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 lg:w-52"
          />

          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400">
            /
          </kbd>
        </div>

        {/* AI Status */}
        <div className="hidden items-center gap-2 rounded-full bg-blue-50 px-3 py-2 sm:flex">
          <Sparkles size={15} className="text-blue-600" />
          <span className="text-xs font-semibold text-blue-700">
            AI Enabled
          </span>
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" />
        </button>

        {/* Divider */}
        <div className="hidden h-8 w-px bg-slate-200 sm:block" />

        {/* User Profile */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100">
            <UserCircle size={23} className="text-blue-700" />
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-slate-800">
              User
            </p>
            <p className="text-xs text-slate-500">
              Workspace Member
            </p>
          </div>

          <ChevronDown
            size={15}
            className="hidden text-slate-400 sm:block"
          />
        </button>

      </div>
    </header>
  );
};

export default Navbar;
