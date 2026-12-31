import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../../services/supabase";

const AuthGate = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === "SIGNED_OUT") localStorage.removeItem("datamind_dataset");
      setSession(next);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <p className="p-8">Loading…</p>;

  if (!session) {
    const signIn = () =>
      supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin },
      });

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6">
        <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-xl">
          <img src="/logo-full.png" alt="DataMind.Ai" className="mx-auto w-full" />
          <p className="mt-2 text-sm text-slate-500">
            Upload a CSV or Excel file and explore it with charts and AI.
          </p>
          <button
            onClick={signIn}
            className="mt-8 w-full cursor-pointer rounded-lg border border-slate-300 px-4 py-3 font-medium text-slate-800 hover:bg-slate-50"
          >
            Continue with Google
          </button>
          <p className="mt-4 text-xs text-slate-400">
            Your datasets are visible only to your account in the app.
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
};

export default AuthGate;
