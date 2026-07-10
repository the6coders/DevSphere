/**
 * LoadingSpinner — accessible spinning ring.
 *
 * Props:
 *   size   — "sm" | "md" | "lg"  (default "md")
 *   label  — screen-reader text  (default "Loading…")
 *   className — extra Tailwind classes on the wrapper
 */
const LoadingSpinner = ({ size = "md", label = "Loading…", className = "" }) => {
  const sizeMap = {
    sm: "w-4 h-4 border-2",
    md: "w-7 h-7 border-2",
    lg: "w-10 h-10 border-[3px]",
  };

  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-flex items-center justify-center ${className}`}
    >
      <span
        className={`rounded-full border-zinc-700 border-t-blue-500 animate-spin ${sizeMap[size] ?? sizeMap.md}`}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
};

export default LoadingSpinner;
