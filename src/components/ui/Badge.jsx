/**
 * Badge — pill label with semantic colour variants.
 *
 * Props:
 *   variant — "default" | "blue" | "green" | "amber" | "red" | "purple"
 *   size    — "sm" | "md"
 *   dot     — show a leading coloured dot
 */
const VARIANTS = {
  default: "bg-zinc-800 text-zinc-300 border-zinc-700",
  blue:    "bg-blue-500/10 text-blue-400 border-blue-500/25",
  green:   "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  amber:   "bg-amber-500/10 text-amber-400 border-amber-500/25",
  red:     "bg-red-500/10 text-red-400 border-red-500/25",
  purple:  "bg-violet-500/10 text-violet-400 border-violet-500/25",
};

const DOT_COLORS = {
  default: "bg-zinc-400",
  blue:    "bg-blue-400",
  green:   "bg-emerald-400",
  amber:   "bg-amber-400",
  red:     "bg-red-400",
  purple:  "bg-violet-400",
};

const SIZES = {
  sm: "px-2 py-0.5 text-[10px] font-semibold",
  md: "px-2.5 py-1 text-xs font-medium",
};

const Badge = ({ children, variant = "default", size = "md", dot = false, className = "" }) => {
  const variantClass = VARIANTS[variant] ?? VARIANTS.default;
  const sizeClass = SIZES[size] ?? SIZES.md;
  const dotColor = DOT_COLORS[variant] ?? DOT_COLORS.default;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border leading-none ${variantClass} ${sizeClass} ${className}`}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
};

export default Badge;
