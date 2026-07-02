import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiSearch, FiBell, FiEdit2, FiMenu, FiX } from "react-icons/fi";
import { sidebarMenu } from "@/constants/sidebarMenu";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="h-16 border-b border-zinc-800 bg-[#0d1117] sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto h-full px-4 flex items-center gap-4">

          {/* Left — logo + popular posts */}
          <div className="flex items-center gap-5 shrink-0">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <span className="text-white font-bold text-xs leading-none">D</span>
              </div>
              <span className="text-white font-bold text-lg tracking-tight hidden sm:block">
                DevSphere
              </span>
            </div>

            <span className="hidden md:block text-zinc-700">·</span>

            <button
              className="hidden md:block text-zinc-400 hover:text-white text-sm font-medium transition-colors"
            >
              Popular Posts
            </button>
          </div>

          {/* Center — search */}
          <div className="flex-1 max-w-sm mx-auto hidden sm:block">
            <label htmlFor="navbar-search" className="sr-only">Search</label>
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm pointer-events-none" />
              <input
                id="navbar-search"
                type="search"
                placeholder="Search articles, tags, people…"
                className="w-full bg-zinc-800/70 border border-zinc-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500 focus:bg-zinc-800 transition-colors"
              />
            </div>
          </div>

          {/* Right — actions */}
          <div className="flex items-center gap-2 ml-auto shrink-0">
            <button
              className="hidden md:flex items-center gap-1.5 text-zinc-300 hover:text-white border border-zinc-700 hover:border-zinc-500 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
            >
              <FiEdit2 className="text-sm" />
              Write
            </button>

            <button
              className="hidden md:flex items-center justify-center w-9 h-9 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              aria-label="Notifications"
            >
              <FiBell className="text-lg" />
            </button>

            <button
              className="bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              type="button"
            >
              Sign In
            </button>

            {/* Hamburger — mobile only */}
            <button
              className="md:hidden flex items-center justify-center w-9 h-9 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#0d1117] border-t border-zinc-800 overflow-y-auto px-4 py-5 flex flex-col gap-1"
        >
          {/* Mobile search */}
          <div className="relative mb-3">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm pointer-events-none" />
            <input
              type="search"
              placeholder="Search…"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {sidebarMenu.map(({ id, title, icon: Icon, path }) => (
            <NavLink
              key={id}
              to={path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                ${isActive ? "bg-zinc-800 text-white" : "text-zinc-400 hover:bg-zinc-800/60 hover:text-white"}`
              }
            >
              <Icon className="text-xl shrink-0" />
              {title}
            </NavLink>
          ))}

          <div className="mt-3 border-t border-zinc-800 pt-3">
            <button
              className="flex items-center gap-2.5 text-zinc-300 hover:text-white px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800/60 transition-colors w-full"
            >
              <FiEdit2 className="text-xl" />
              Write
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;