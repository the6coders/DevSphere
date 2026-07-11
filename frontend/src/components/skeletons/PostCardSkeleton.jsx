import Skeleton from "@/components/ui/Skeleton";

/**
 * PostCardSkeleton — loading placeholder matching the PostCard layout.
 */
const PostCardSkeleton = () => {
  return (
    <div className="py-6 px-4 -mx-4 border-b border-zinc-800/60" aria-hidden="true">
      {/* Author row */}
      <div className="flex items-center gap-2.5 mb-3">
        <Skeleton.Avatar size="md" />
        <div className="flex items-center gap-2 flex-1">
          <Skeleton className="h-3 w-24 rounded" />
          <Skeleton className="h-3 w-16 rounded" />
          <Skeleton className="h-3 w-12 rounded" />
        </div>
      </div>

      {/* Title */}
      <Skeleton className="h-5 w-4/5 rounded mb-1.5" />
      <Skeleton className="h-5 w-3/5 rounded mb-3" />

      {/* Excerpt */}
      <Skeleton.Text lines={2} className="mb-4" />

      {/* Tags + actions */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-14 rounded-full" />
          <Skeleton className="h-6 w-18 rounded-full" />
          <Skeleton className="h-6 w-12 rounded-full" />
        </div>
        <div className="flex gap-4">
          <Skeleton className="h-4 w-10 rounded" />
          <Skeleton className="h-4 w-10 rounded" />
        </div>
      </div>
    </div>
  );
};

export default PostCardSkeleton;
