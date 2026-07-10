import { useEffect } from "react";
import { FiMessageCircle } from "react-icons/fi";
import CommentBox from "./CommentBox";
import CommentCard from "./CommentCard";
import { useCommentStore } from "@/store/commentStore";

/**
 * CommentsSection — fetches and displays nested comments for a post.
 *
 * Props:
 *   postId: string  — MongoDB _id of the post
 */
const CommentsSection = ({ postId }) => {
  const { comments, loading, error, fetchComments, clearComments } = useCommentStore();

  useEffect(() => {
    if (postId) fetchComments(postId);
    return () => clearComments();
  }, [postId, fetchComments, clearComments]);

  // Total count includes all replies
  const countAll = (list) => list.reduce((acc, c) => acc + 1 + countAll(c.replies ?? []), 0);
  const total = countAll(comments);

  return (
    <section aria-labelledby="discussion-heading" className="mt-10">
      {/* Heading */}
      <div className="flex items-center gap-2 mb-6">
        <FiMessageCircle className="text-zinc-400 text-lg" aria-hidden="true" />
        <h2 id="discussion-heading" className="text-lg font-bold text-white">
          Discussion <span className="text-zinc-500 text-base font-normal">({total})</span>
        </h2>
      </div>

      {/* Comment input */}
      <CommentBox postId={postId} />

      {/* States */}
      {loading && (
        <div className="space-y-4 animate-pulse">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-3 py-4">
              <div className="w-8 h-8 rounded-full bg-zinc-800 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-zinc-800 rounded w-24" />
                <div className="h-3 bg-zinc-800 rounded w-full" />
                <div className="h-3 bg-zinc-800 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && error && <p className="text-sm text-red-400 py-6 text-center">{error}</p>}

      {!loading && !error && comments.length === 0 && (
        <p className="text-sm text-zinc-500 py-6 text-center">Be the first to start the discussion.</p>
      )}

      {/* Comment list */}
      {!loading && comments.length > 0 && (
        <div>
          {comments.map((comment) => (
            <CommentCard key={comment._id} comment={comment} />
          ))}
        </div>
      )}
    </section>
  );
};

export default CommentsSection;
