
import { Bell, UserCircle } from "lucide-react";

const Navbar = () => {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">

      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Data Analytics Workspace
        </h2>
      </div>

      <div className="flex items-center gap-5 text-slate-600">
        <button aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={25} />
          <span className="text-sm font-medium">User</span>
        </div>
      </div>

    </header>
  );
};

export default Navbar;
