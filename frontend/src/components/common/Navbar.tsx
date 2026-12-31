
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { supabase } from "../../services/supabase";

const Navbar = () => {
  const [email, setEmail] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? "");
    });
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-7">

      {/* Workspace Identity */}
      <div className="flex items-center gap-3">
        <img src="/logo-mark.png" alt="" className="h-9 w-9 rounded-lg bg-white" />

        <div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            Analytics Workspace
          </h2>

          <p className="hidden text-xs text-slate-500 sm:block">
            DataMind-AI Platform
          </p>
        </div>
      </div>

      {/* Account */}
      <div className="flex items-center gap-3">
        <span className="hidden max-w-56 truncate text-sm text-slate-500 md:block">
          {email}
        </span>
        <button
          type="button"
          onClick={() => supabase.auth.signOut()}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          <LogOut size={15} />
          Sign out
        </button>
      </div>

    </header>
  );
};

export default Navbar;
