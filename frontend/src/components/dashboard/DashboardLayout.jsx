import Navbar from "@/components/layout/Navbar";
import DashboardSidebar from "./DashboardSidebar";

/**
 * DashboardLayout — full-page shell for the creator dashboard.
 * Renders Navbar at top, DashboardSidebar on the left, and main content area.
 *
 * Props:
 *   activeSection  — currently active nav section key
 *   onSectionSelect — callback when user clicks a nav item
 *   sidebarOpen    — whether mobile sidebar overlay is visible
 *   onSidebarClose — callback to close the mobile overlay
 *   user           — { name, username, initials, avatarGradient }
 *   children       — section content
 */
const DashboardLayout = ({
  activeSection,
  onSectionSelect,
  sidebarOpen,
  onSidebarClose,
  user,
  children,
}) => {
  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <Navbar />

      <div className="max-w-375 mx-auto flex">
        {/* Sidebar */}
        <div className="hidden md:block w-60 shrink-0">
          <DashboardSidebar
            active={activeSection}
            onSelect={onSectionSelect}
            isOpen={sidebarOpen}
            onClose={onSidebarClose}
            user={user}
          />
        </div>

        {/* Mobile sidebar — rendered outside the grid flow so it can overlay */}
        <div className="md:hidden">
          <DashboardSidebar
            active={activeSection}
            onSelect={onSectionSelect}
            isOpen={sidebarOpen}
            onClose={onSidebarClose}
            user={user}
          />
        </div>

        {/* Main content */}
        <main className="flex-1 min-w-0 px-5 lg:px-8 py-8 border-l border-zinc-800">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
