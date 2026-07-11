/**
 * Skeleton — animated placeholder for loading states.
 *
 * Usage:
 *   <Skeleton className="h-4 w-3/4 rounded" />
 *   <Skeleton.Text lines={3} />
 *   <Skeleton.Avatar size="lg" />
 */

const Skeleton = ({ className = "" }) => (
  <div
    className={`animate-pulse bg-zinc-800/80 rounded ${className}`}
    aria-hidden="true"
  />
);

/** A stack of text-line skeletons */
Skeleton.Text = function SkeletonText({ lines = 3, className = "" }) {
  const widths = ["w-full", "w-5/6", "w-4/6", "w-3/4", "w-11/12"];
  return (
    <div className={`space-y-2 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-3.5 rounded animate-pulse bg-zinc-800/80 ${widths[i % widths.length]}`}
        />
      ))}
    </div>
  );
};

/** Circle avatar placeholder */
Skeleton.Avatar = function SkeletonAvatar({ size = "md" }) {
  const sizeMap = { sm: "w-6 h-6", md: "w-8 h-8", lg: "w-12 h-12", xl: "w-16 h-16" };
  return (
    <div
      className={`rounded-full animate-pulse bg-zinc-800/80 shrink-0 ${sizeMap[size] ?? sizeMap.md}`}
      aria-hidden="true"
    />
  );
};

export default Skeleton;
