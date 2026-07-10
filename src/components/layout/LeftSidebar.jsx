import { Link } from "react-router-dom";
import { sidebarMenu } from "@/constants/sidebarMenu";
import SidebarItem from "@/components/ui/SidebarItem";

const LeftSidebar = ({ className = "" }) => {
  return (
    <aside
      className={`sticky z-50 top-16 h-[calc(100vh-120px)] flex flex-col border-r border-zinc-800 bg-[#0d1117] px-3 py-5 ${className} h-screen `}
    >
      {/* Logo */}
      {/* <Link to="/" className="flex items-center gap-2.5 px-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0" aria-hidden="true">
          <span className="text-white font-bold text-sm leading-none">D</span>
        </div>
        <span className="text-white text-lg font-bold tracking-tight">DevSphere</span>
      </Link> */}

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto" aria-label="Main navigation">
        <div className="flex flex-col overflow-y-auto h-[40%]">
          {sidebarMenu.slice(0, 5).map((item) => (
            <SidebarItem key={item.id} {...item} />
          ))}
        </div>

        <div className="my-3 border-t border-zinc-800 pl-2 rounded-md bg-gray-400/15" aria-hidden="true">
          <p className="text-white max-w-26 bg-black/60 rounded-2xl text-sm tracking-wider mt-3 mb-2 px-2">
            <div className="rounded-full bg-green-400 w-1.5 h-1.5 inline-block "></div> what's new
          </p>
          <p className="text-white rounded-2xl text-sm tracking-wider mt-3 mb-2 px-3">📑 Read any article as Markdown</p>
          <p className="text-white rounded-2xl text-sm tracking-wider mt-3 mb-2 pb-2 px-3">
            Add.md to any article <br />
            URL, or send an Accep... <br />
            <br />
            +1 more →
          </p>
        </div>

        <nav className="flex justify-between pr-5 overflow-y-auto" aria-label="Main navigation">
          {sidebarMenu.slice(5, 7).map((item) => (
            <SidebarItem key={item.id} {...item} />
          ))}
        </nav>
      </nav>

      {/* Bottom — Sign In */}
      <div className="pt-4 border-t border-zinc-800">
        <Link
          to="/login"
          className="block w-full mb-5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold py-2 rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1117] text-center"
        >
          Sign In
        </Link>
      </div>
    </aside>
  );
};

export default LeftSidebar;
