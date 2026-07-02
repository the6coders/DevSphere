import { sidebarMenu } from "@/constants/sidebarMenu";
import SidebarItem from "@/components/ui/SidebarItem";

const LeftSidebar = () => {
  return (
    <aside className="sticky z-10 top-16 h-[calc(100vh-120px)] flex flex-col border-r border-zinc-800 bg-[#0d1117] px-3 py-5">

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-3 mb-6">
        <div
          className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <span className="text-white font-bold text-sm leading-none">D</span>
        </div>
        <span className="text-white text-lg font-bold tracking-tight">DevSphere</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto" aria-label="Main navigation">
        {sidebarMenu.map((item) => (
          <SidebarItem key={item.id} {...item} />
        ))}
      </nav>

      {/* Bottom — Sign In */}
      <div className="pt-4 border-t border-zinc-800">
        <button
          className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold py-2.5 rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1117]"
          type="button"
        >
          Sign In
        </button>
      </div>

    </aside>
  );
};

export default LeftSidebar;