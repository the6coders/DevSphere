import { useState } from "react";
import { Link } from "react-router-dom";
import { FiSend } from "react-icons/fi";
import { useAuthStore } from "@/store/authStore";
import { useCommentStore } from "@/store/commentStore";
import { toast } from "@/store/toastStore";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

/**
 * CommentBox — Submit a top-level comment.
 *
 * Props:
 *   postId: string
 */
const CommentBox = ({ postId }) => {
  const [value, setValue] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const addComment = useCommentStore((s) => s.addComment);

  if (!token) {
    return (
      <div className="mb-8 text-center py-6 border border-zinc-800 rounded-xl">
        <p className="text-sm text-zinc-500 mb-3">Sign in to join the discussion.</p>
        <Link to="/login" className="text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors">
          Sign In
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const content = value.trim();
    if (!content) return;

    setSubmitting(true);
    const result = await addComment(postId, content);
    setSubmitting(false);

    if (result.success) {
      setValue("");
      toast.success("Comment posted!");
    } else {
      toast.error(result.message ?? "Failed to post comment");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      {user && (
        <p className="text-xs text-zinc-500 mb-2">
          Commenting as <span className="text-zinc-300">{user.username}</span>
        </p>
      )}
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Write a thoughtful comment…"
        rows={3}
        disabled={submitting}
        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors disabled:opacity-60"
        aria-label="Write a comment"
      />
      <div className="flex justify-end mt-2">
        <button
          type="submit"
          disabled={!value.trim() || submitting}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          {submitting ? (
            <LoadingSpinner size="sm" label="Posting…" />
          ) : (
            <>
              <FiSend className="text-sm" />
              Post Comment
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default CommentBox;
