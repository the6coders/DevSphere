/**
 * Button — reusable button with Hashnode-style variants.
 *
 * Props:
 *   variant  — "primary" | "secondary" | "ghost" | "danger" | "outline"
 *   size     — "sm" | "md" | "lg"
 *   loading  — shows spinner and disables interaction
 *   leftIcon / rightIcon — React element (icon)
 *   as       — element type override, e.g. "a" for anchor (pass href directly)
 *   All standard button/anchor HTML attributes are forwarded.
 */
import LoadingSpinner from "./LoadingSpinner";

const VARIANTS = {
  primary:   "bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white border-transparent focus-visible:ring-blue-500",
  secondary: "bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-800 text-white border-zinc-700 focus-visible:ring-zinc-500",
  ghost:     "bg-transparent hover:bg-zinc-800/60 active:bg-zinc-800 text-zinc-400 hover:text-white border-transparent focus-visible:ring-zinc-500",
  outline:   "bg-transparent hover:bg-zinc-800/40 text-zinc-300 hover:text-white border-zinc-700 hover:border-zinc-500 focus-visible:ring-zinc-500",
  danger:    "bg-red-600 hover:bg-red-500 active:bg-red-700 text-white border-transparent focus-visible:ring-red-500",
};

const SIZES = {
  sm: "px-3 py-1.5 text-xs gap-1.5 rounded-lg",
  md: "px-4 py-2.5 text-sm gap-2 rounded-xl",
  lg: "px-6 py-3 text-base gap-2.5 rounded-xl",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  leftIcon,
  rightIcon,
  disabled,
  className = "",
  as: Tag = "button",
  type = "button",
  ...props
}) => {
  const variantClass = VARIANTS[variant] ?? VARIANTS.primary;
  const sizeClass = SIZES[size] ?? SIZES.md;
  const isDisabled = disabled || loading;

  return (
    <Tag
      type={Tag === "button" ? type : undefined}
      disabled={Tag === "button" ? isDisabled : undefined}
      aria-disabled={isDisabled}
      className={`
        relative inline-flex items-center justify-center font-semibold border
        transition-all duration-150
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1117]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
        ${variantClass} ${sizeClass} ${className}
      `}
      {...props}
    >
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <LoadingSpinner size="sm" />
        </span>
      )}
      <span className={`inline-flex items-center gap-[inherit] ${loading ? "opacity-0" : ""}`}>
        {leftIcon && <span aria-hidden="true">{leftIcon}</span>}
        {children}
        {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
      </span>
    </Tag>
  );
};

export default Button;
