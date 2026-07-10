import PostCardSkeleton from "./PostCardSkeleton";

/**
 * FeedSkeleton — renders N PostCardSkeleton placeholders.
 *
 * Props:
 *   count — number of skeleton cards to show (default 5)
 */
const FeedSkeleton = ({ count = 5 }) => {
  return (
    <div aria-label="Loading posts" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  );
};

export default FeedSkeleton;
