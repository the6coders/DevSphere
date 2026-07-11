// import Navbar from "@/components/layout/Navbar";
import LeftSidebar from "@/components/layout/LeftSidebar";

/**
 * AuthLayout — page shell for authentication screens.
 * Renders the Navbar and LeftSidebar on md+ screens,
 * and horizontally centers the auth content in the remaining space.
 * On mobile, the sidebar is hidden and the content is full-width centered.
 */
const AuthLayout = ({ children }) => {
  return (
    <div className="h-screen overflow-hidden bg-[#0d1117] text-white">
      {/* <Navbar /> */}

      <div className="h-full max-w-[1900px] mx-auto grid grid-cols-1 md:grid-cols-[250px_1fr]">
        {/* Left sidebar — tablet and up */}
        <div className="hidden md:block overflow-y-auto">
          <LeftSidebar />
        </div>

        {/* Auth content — centered in the remaining column */}
        <main className="flex flex-col items-center justify-center h-full overflow-y-hidden" aria-label="Authentication">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;
