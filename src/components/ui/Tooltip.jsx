/**
 * Tooltip — lightweight CSS-driven tooltip.
 *
 * Wraps any element and shows a label on hover / focus.
 *
 * Props:
 *   content   — string tooltip text
 *   position  — "top" | "bottom" | "left" | "right"  (default "top")
 *   className — extra classes on the wrapper span
 *
 * Usage:
 *   <Tooltip content="Delete post">
 *     <button>...</button>
 *   </Tooltip>
 */
const POSITIONS = {
  top:    "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left:   "right-full top-1/2 -translate-y-1/2 mr-2",
  right:  "left-full top-1/2 -translate-y-1/2 ml-2",
};

const Tooltip = ({ content, position = "top", children, className = "" }) => {
  if (!content) return children;

  const posClass = POSITIONS[position] ?? POSITIONS.top;

  return (
    <span className={`relative inline-flex group ${className}`}>
      {children}
      <span
        role="tooltip"
        className={`
          pointer-events-none absolute z-50 ${posClass}
          whitespace-nowrap rounded-lg bg-zinc-700 border border-zinc-600
          px-2.5 py-1.5 text-xs font-medium text-white shadow-lg
          opacity-0 scale-95
          group-hover:opacity-100 group-hover:scale-100
          group-focus-within:opacity-100 group-focus-within:scale-100
          transition-all duration-150
        `}
      >
        {content}
      </span>
    </span>
  );
};

export default Tooltip;
