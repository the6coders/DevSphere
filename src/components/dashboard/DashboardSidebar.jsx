import { Link } from "react-router-dom";
import {
  FiBarChart2, FiFileText, FiEdit3, FiBookmark,
  FiClock, FiSettings, FiX, FiPenTool,
} from "react-icons/fi";

const NAV_ITEMS = [
  { key: "overview",  label: "Overview",        icon: FiBarChart2  },
  { key: "posts",     label: "My Posts",         icon: FiFileText   },
  { key: "drafts",    label: "Drafts",           icon: FiEdit3      },
  { key: "bookmarks", label: "Bookmarks",        icon: FiBookmark   },
  { key: "history",   label: "Reading History",  icon: FiClock      },
  { key: "settings",  label: "Settings",         icon: FiSettings   },
];

const DashboardSidebar = ({ active, onSelect, isOpen, onClose, user }) => {
  const { name, username, initials, avatarGradient } = user;

  const handleSelect = (key) => {
    onSelect(key);
    onClose();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed md:sticky top-0 md:top-16 left-0 z-40 md:z-auto
          w-60 md:w-auto
          h-screen md:h-[calc(100vh-4rem)]
          flex flex-col
          bg-[#0d1117] border-r border-zinc-800
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
        aria-label="Dashboard navigation"
      >
        {/* Mobile close button */}
        <div className="flex items-center justify-between px-4 pt-5 pb-2 md:hidden">
          <span className="text-white font-bold text-base">Dashboard</span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Close menu"
          >
            <FiX className="text-lg" />
          </button>
        </div>

        {/* User info */}
        <div className="px-4 py-5 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl bg-linear-to-br ${avatarGradient} flex items-center justify-center text-white text-sm font-bold shrink-0`}
              aria-hidden="true"
            >
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold leading-none truncate">{name}</p>
              <p className="text-zinc-500 text-xs mt-1 truncate">@{username}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-3 overflow-y-auto" aria-label="Dashboard sections">
          <ul className="space-y-0.5">
            {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => handleSelect(key)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                    ${active === key
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    }
                  `}
                  aria-current={active === key ? "page" : undefined}
                >
                  <Icon className="text-lg shrink-0" aria-hidden="true" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* New Post CTA */}
        <div className="px-3 pb-5 pt-3 border-t border-zinc-800">
          <Link
            to="/write"
            className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <FiPenTool className="text-sm" aria-hidden="true" />
            New Post
          </Link>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
