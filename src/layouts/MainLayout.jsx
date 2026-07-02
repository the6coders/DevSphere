import Navbar from "@/components/layout/Navbar";
import LeftSidebar from "@/components/layout/LeftSidebar";
import RightSidebar from "@/components/layout/RightSidebar";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <Navbar />

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-[250px_1fr] lg:grid-cols-[250px_1fr_320px]">

        {/* Left sidebar — tablet and up */}
        <div className="hidden md:block">
          <LeftSidebar />
        </div>

        {/* Main content */}
        <main className="min-w-0 px-4 py-6">
          {children}
        </main>

        {/* Right sidebar — desktop only */}
        <div className="hidden lg:block">
          <RightSidebar />
        </div>

      </div>
    </div>
  );
};

export default MainLayout;