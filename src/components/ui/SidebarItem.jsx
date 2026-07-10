import { NavLink } from "react-router-dom";

const SidebarItem = ({ title, icon: Icon, path }) => {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `
        group
        flex
        items-center
        gap-3
        rounded-lg
        px-3
        py-2.5
        text-sm
        font-medium
        transition-all
        duration-200

        ${
          isActive
            ? "bg-zinc-800 text-white"
            : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
        }
      `
      }
    >
      <Icon
        className="
          text-lg
          transition-transform
          duration-200
          group-hover:scale-110
        "
      />

      <span>{title}</span>

    </NavLink>
  );
};

export default SidebarItem;