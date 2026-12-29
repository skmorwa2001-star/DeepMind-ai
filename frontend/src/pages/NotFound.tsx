
import { AlertCircle, ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
        <AlertCircle size={32} className="text-slate-500" />
      </div>

      <p className="mt-6 text-sm font-semibold tracking-widest text-slate-500">
        ERROR 404
      </p>

      <h1 className="mt-2 text-3xl font-bold text-slate-900">
        Page Not Found
      </h1>

      <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
        The page you're looking for doesn't exist or may have been moved.
        Let's get you back to your workspace.
      </p>

      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
      >
        <Home size={16} />
        Back to Dashboard
      </Link>

      <Link
        to="/datasets"
        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
      >
        <ArrowLeft size={15} />
        Go to Datasets
      </Link>
    </div>
  );
};

export default NotFound;
