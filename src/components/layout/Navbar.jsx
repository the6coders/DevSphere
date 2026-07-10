import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { FiSearch, FiBell, FiEdit2, FiMenu, FiX, FiLogOut, FiUser, FiTrash2 } from "react-icons/fi";
import { sidebarMenu } from "@/constants/sidebarMenu";
import { useAuthStore } from "@/store/authStore";
import { useNotificationStore } from "@/store/notificationStore";
import { toast } from "@/store/toastStore";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const logout = useAuthStore((s) => s.logout);

  const {
    notifications,
    unreadCount,
    loading: notifLoading,
    fetchNotifications,
    fetchUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotificationStore();

  const isAuthenticated = !!token;

  // Fetch unread count once on mount when authenticated
  useEffect(() => {
    if (isAuthenticated) fetchUnreadCount();
  }, [isAuthenticated, fetchUnreadCount]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    navigate("/login");
  };

  // Derive display name and avatar
  const displayName = user ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || user.username : "";
  const avatarUrl = user?.profilePicture?.url;
  const initials = user
    ? ((user.firstName?.[0] ?? "") + (user.lastName?.[0] ?? "")).toUpperCase() || user.username?.[0]?.toUpperCase()
    : "";

  return (
    <>
      <header className="h-16 border-b border-zinc-800 bg-[#0d1117] sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto h-full px-4 flex items-center gap-4">
          {/* Left — logo */}
          <div className="flex items-center gap-5 shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center shrink-0" aria-hidden="true">
                <span className="text-white font-bold text-xs leading-none">D</span>
              </div>
              <span className="text-white font-bold text-lg tracking-tight hidden sm:block">DevSphere</span>
            </Link>

            <span className="hidden md:block text-zinc-700">·</span>

            <button className="hidden md:block text-zinc-400 hover:text-white text-sm font-medium transition-colors">Popular Posts</button>
          </div>

          {/* Center — search */}
          <div className="flex-1 max-w-sm mx-auto hidden sm:block">
            <label htmlFor="navbar-search" className="sr-only">
              Search
            </label>
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm pointer-events-none" />
              <input
                id="navbar-search"
                type="search"
                placeholder="Search articles, tags, people…"
                readOnly
                onFocus={() => navigate("/search")}
                className="w-full bg-zinc-800/70 border border-zinc-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500 focus:bg-zinc-800 transition-colors cursor-pointer"
              />
            </div>
          </div>

          {/* Right — actions */}
          <div className="flex items-center gap-2 ml-auto shrink-0">
            {isAuthenticated ? (
              <>
                <Link
                  to="/write"
                  className="hidden md:flex items-center gap-1.5 text-zinc-300 hover:text-white border border-zinc-700 hover:border-zinc-500 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                >
                  <FiEdit2 className="text-sm" />
                  Write
                </Link>

                {/* Notification bell + dropdown */}
                <div className="relative hidden md:block" ref={notifRef}>
                  <button
                    onClick={() => {
                      const next = !notifOpen;
                      setNotifOpen(next);
                      if (next) fetchNotifications();
                    }}
                    className="flex items-center justify-center w-9 h-9 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors relative"
                    aria-label="Notifications"
                  >
                    <FiBell className="text-lg" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-blue-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </span>
                    )}
                  </button>

                  {notifOpen && (
                    <div className="absolute right-0 top-11 w-80 bg-[#0d1117] border border-zinc-800 rounded-xl shadow-2xl z-50 overflow-hidden">
                      {/* Header */}
                      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
                        <span className="text-sm font-semibold text-white">Notifications</span>
                        {unreadCount > 0 && (
                          <button onClick={markAllAsRead} className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
                            Mark all as read
                          </button>
                        )}
                      </div>

                      {/* List */}
                      <div className="max-h-80 overflow-y-auto divide-y divide-zinc-800/50">
                        {notifLoading ? (
                          <p className="text-center text-zinc-500 text-xs py-6">Loading…</p>
                        ) : notifications.length === 0 ? (
                          <p className="text-center text-zinc-500 text-xs py-6">No notifications yet.</p>
                        ) : (
                          notifications.slice(0, 8).map((n) => {
                            const nId = n.id ?? n._id;
                            const isRead = n.read ?? n.isRead ?? false;
                            const actor = n.actor;
                            const actorName = actor
                              ? `${actor.firstName ?? ""} ${actor.lastName ?? ""}`.trim() || actor.username
                              : "Someone";
                            return (
                              <div
                                key={nId}
                                onClick={() => {
                                  if (!isRead) markAsRead(nId);
                                  setNotifOpen(false);
                                }}
                                className={`group flex gap-2.5 px-4 py-3 cursor-pointer hover:bg-zinc-800/60 transition-colors ${!isRead ? "bg-zinc-900/60" : ""}`}
                              >
                                {/* Actor avatar */}
                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 text-white text-xs font-bold overflow-hidden">
                                  {actor?.profilePicture?.url ? (
                                    <img src={actor.profilePicture.url} alt={actorName} className="w-full h-full object-cover" />
                                  ) : (
                                    actorName[0]?.toUpperCase()
                                  )}
                                </div>

                                {/* Text */}
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs text-zinc-300 leading-snug">{n.message}</p>
                                  <p className="text-xs text-zinc-600 mt-0.5">{n.createdAt}</p>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {!isRead && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      deleteNotification(nId);
                                    }}
                                    className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 transition-all"
                                    aria-label="Delete"
                                  >
                                    <FiTrash2 className="text-xs" />
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* User avatar + dropdown */}
                <Link
                  to={`/profile/${user?.username}`}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  aria-label="My profile"
                >
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={displayName} className="w-8 h-8 rounded-full object-cover border border-zinc-700" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold border border-zinc-700">
                      {initials || <FiUser className="text-sm" />}
                    </div>
                  )}
                  <span className="hidden md:block text-sm text-zinc-300 font-medium max-w-[120px] truncate">{displayName}</span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="hidden md:flex items-center justify-center w-9 h-9 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors"
                  aria-label="Sign out"
                  title="Sign out"
                >
                  <FiLogOut className="text-lg" />
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Sign In
              </Link>
            )}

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
          <div className="relative mb-3">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm pointer-events-none" />
            <input
              type="search"
              placeholder="Search…"
              readOnly
              onFocus={() => {
                navigate("/search");
                setMobileOpen(false);
              }}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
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

          <div className="mt-3 border-t border-zinc-800 pt-3 space-y-1">
            <Link
              to="/write"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 text-zinc-300 hover:text-white px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800/60 transition-colors w-full"
            >
              <FiEdit2 className="text-xl" />
              Write
            </Link>

            {isAuthenticated ? (
              <button
                onClick={() => {
                  handleLogout();
                  setMobileOpen(false);
                }}
                className="flex items-center gap-2.5 text-red-400 hover:text-red-300 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800/60 transition-colors w-full"
              >
                <FiLogOut className="text-xl" />
                Sign out
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 text-blue-400 hover:text-blue-300 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800/60 transition-colors w-full"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
