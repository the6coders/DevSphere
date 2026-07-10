import { Link } from "react-router-dom";
import { FiMenu, FiPenTool } from "react-icons/fi";

const DashboardHeader = ({ title, subtitle, action, onMenuClick }) => {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-zinc-500 text-sm mt-0.5">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Section CTA (e.g., "Write New Post") */}
        {action && (
          <Link
            to={action.to}
            className="hidden sm:flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <FiPenTool className="text-sm" aria-hidden="true" />
            {action.label}
          </Link>
        )}

        {/* Mobile sidebar toggle */}
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-500 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Open dashboard menu"
        >
          <FiMenu className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
