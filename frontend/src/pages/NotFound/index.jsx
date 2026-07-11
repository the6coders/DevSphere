import { Link } from "react-router-dom";
import { FiArrowLeft, FiSearch } from "react-icons/fi";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#0d1117] flex flex-col items-center justify-center px-4 text-center">
      {/* Decorative glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* 404 number */}
      <p className="relative text-8xl sm:text-9xl font-black text-zinc-800 select-none leading-none mb-6">
        404
      </p>

      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center mb-6">
        <FiSearch className="text-2xl text-zinc-500" aria-hidden="true" />
      </div>

      {/* Copy */}
      <h1 className="text-2xl font-bold text-white mb-3 tracking-tight">
        Page not found
      </h1>
      <p className="text-zinc-500 text-sm max-w-xs leading-relaxed mb-8">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved. Let&apos;s get you back on track.
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1117]"
        >
          <FiArrowLeft aria-hidden="true" />
          Back to Home
        </Link>

        <Link
          to="/search"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-500 px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1117]"
        >
          <FiSearch aria-hidden="true" />
          Search DevSphere
        </Link>
      </div>

      {/* Brand mark */}
      <div className="mt-16 flex items-center gap-2 opacity-30">
        <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center">
          <span className="text-white font-bold text-xs leading-none">D</span>
        </div>
        <span className="text-zinc-400 text-sm font-bold tracking-tight">DevSphere</span>
      </div>
    </div>
  );
};

export default NotFound;

