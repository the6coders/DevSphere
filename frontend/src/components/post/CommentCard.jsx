import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiCornerDownRight, FiEdit2, FiTrash2, FiX, FiSend } from "react-icons/fi";
import { useAuthStore } from "@/store/authStore";
import { useCommentStore } from "@/store/commentStore";
import { toast } from "@/store/toastStore";
import { getDisplayName, formatTimeAgo } from "@/utils/userUtils";

const AVATAR_COLORS = [
  "bg-blue-600",
  "bg-purple-600",
  "bg-emerald-600",
  "bg-orange-500",
  "bg-pink-600",
  "bg-teal-600",
  "bg-yellow-600",
  "bg-rose-600",
];
const colorFor = (name) => AVATAR_COLORS[(name ?? "").split("").reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length];
const initials = (name) =>
  (name ?? "?")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// ── Inline mini textarea ──────────────────────────────────────────────────────
const InlineForm = ({ placeholder, defaultValue = "", onCancel, onSubmit, submitting }) => {
  const [val, setVal] = useState(defaultValue);
  return (
    <div className="mt-2 space-y-2">
      <textarea
        autoFocus
        rows={2}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder={placeholder}
        disabled={submitting}
        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white placeholder:text-zinc-500 resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors disabled:opacity-60"
      />
      <div className="flex gap-2">
        <button
          type="button"
          disabled={!val.trim() || submitting}
          onClick={() => onSubmit(val.trim())}
          className="flex items-center gap-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white px-3 py-1.5 rounded-lg transition-colors"
        >
          <FiSend className="text-xs" />
          {submitting ? "Sending…" : "Submit"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300 px-2 py-1.5 rounded-lg transition-colors"
        >
          <FiX className="text-xs" /> Cancel
        </button>
      </div>
    </div>
  );
};

// ── Single comment ────────────────────────────────────────────────────────────
const CommentCard = ({ comment, depth = 0 }) => {
  const author = comment.author;
  const authorName = getDisplayName(author) || author?.username || "Unknown";
  const username = author?.username ?? "";
  const avatarUrl = author?.profilePicture?.url;
  const timeAgo = formatTimeAgo(comment.createdAt);
  const isDeleted = comment.content === "[deleted]";

  const currentUser = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const { replyComment, updateComment, deleteComment, toggleLike } = useCommentStore();

  const isOwner = !isDeleted && currentUser && username && currentUser.username === username;

  // Detect if current user already liked this comment
  const currentUserId = currentUser?._id ?? currentUser?.id;
  const initialLiked = currentUserId ? (comment.likes ?? []).some((id) => id.toString() === currentUserId.toString()) : false;

  const [liked, setLiked] = useState(initialLiked);
  const [likesCount, setLikesCount] = useState(comment.likes?.length ?? 0);
  const [showReply, setShowReply] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [busy, setBusy] = useState(false);

  // Sync liked state if comment.likes changes (e.g. after re-fetch)
  useEffect(() => {
    setLiked(currentUserId ? (comment.likes ?? []).some((id) => id.toString() === currentUserId.toString()) : false);
    setLikesCount(comment.likes?.length ?? 0);
  }, [comment.likes, currentUserId]);

  const handleLike = async () => {
    if (!token) {
      toast.error("Please sign in to like comments");
      return;
    }
    // Optimistic update
    const nextLiked = !liked;
    const nextCount = likesCount + (nextLiked ? 1 : -1);
    setLiked(nextLiked);
    setLikesCount(nextCount);

    const result = await toggleLike(comment._id);
    if (result.success) {
      setLiked(result.liked);
      setLikesCount(result.likesCount);
    } else {
      // Revert
      setLiked(!nextLiked);
      setLikesCount(likesCount);
      toast.error(result.message ?? "Like failed");
    }
  };

  const handleReply = async (content) => {
    setBusy(true);
    const result = await replyComment(comment._id, content);
    setBusy(false);
    if (result.success) {
      setShowReply(false);
      toast.success("Reply added!");
    } else {
      toast.error(result.message ?? "Failed to reply");
    }
  };

  const handleEdit = async (content) => {
    setBusy(true);
    const result = await updateComment(comment._id, content);
    setBusy(false);
    if (result.success) {
      setShowEdit(false);
      toast.success("Comment updated!");
    } else {
      toast.error(result.message ?? "Failed to update");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this comment?")) return;
    const result = await deleteComment(comment._id);
    if (!result.success) toast.error(result.message ?? "Failed to delete");
  };

  return (
    <div
      className={`flex gap-3 py-5 border-b border-zinc-800/70 last:border-0${depth > 0 ? " pl-4 ml-4 border-l border-zinc-800/50" : ""}`}
    >
      {/* Avatar */}
      {avatarUrl ? (
        <Link to={`/profile/${username}`} className="shrink-0 mt-0.5">
          <img src={avatarUrl} alt={authorName} className="w-8 h-8 rounded-full object-cover" />
        </Link>
      ) : (
        <Link
          to={`/profile/${username}`}
          className={`w-8 h-8 rounded-full ${colorFor(authorName)} flex items-center justify-center shrink-0 mt-0.5`}
          aria-label={`View ${authorName}'s profile`}
        >
          <span className="text-white text-xs font-bold leading-none">{initials(authorName)}</span>
        </Link>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Header */}
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <Link to={`/profile/${username}`} className="text-sm font-semibold text-white hover:text-blue-400 transition-colors">
            {authorName}
          </Link>
          <span className="text-xs text-zinc-600">{timeAgo}</span>
          {comment.isEdited && <span className="text-xs text-zinc-600 italic">(edited)</span>}
        </div>

        {/* Body or edit form */}
        {showEdit ? (
          <InlineForm
            defaultValue={comment.content}
            placeholder="Edit your comment…"
            onCancel={() => setShowEdit(false)}
            onSubmit={handleEdit}
            submitting={busy}
          />
        ) : (
          <p className={`text-sm leading-relaxed mb-3 ${isDeleted ? "text-zinc-600 italic" : "text-zinc-300"}`}>{comment.content}</p>
        )}

        {/* Actions */}
        {!showEdit && (
          <div className="flex items-center gap-4 flex-wrap">
            {/* Like */}
            <button
              type="button"
              onClick={handleLike}
              aria-pressed={liked}
              disabled={isDeleted}
              className={`flex items-center gap-1.5 text-xs font-medium transition-colors disabled:opacity-40 ${
                liked ? "text-pink-400" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <FiHeart className={`text-sm ${liked ? "fill-pink-400" : ""}`} />
              {likesCount}
            </button>

            {/* Reply */}
            {!isDeleted && (
              <button
                type="button"
                onClick={() => {
                  if (!token) {
                    toast.error("Sign in to reply");
                    return;
                  }
                  setShowReply((v) => !v);
                }}
                className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <FiCornerDownRight className="text-sm" />
                Reply
              </button>
            )}

            {/* Owner actions */}
            {isOwner && (
              <>
                <button
                  type="button"
                  onClick={() => setShowEdit((v) => !v)}
                  className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-blue-400 transition-colors"
                >
                  <FiEdit2 className="text-xs" /> Edit
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-red-400 transition-colors"
                >
                  <FiTrash2 className="text-xs" /> Delete
                </button>
              </>
            )}
          </div>
        )}

        {/* Inline reply form */}
        {showReply && (
          <InlineForm
            placeholder={`Reply to ${authorName}…`}
            onCancel={() => setShowReply(false)}
            onSubmit={handleReply}
            submitting={busy}
          />
        )}

        {/* Nested replies */}
        {comment.replies?.length > 0 && (
          <div className="mt-2">
            {comment.replies.map((reply) => (
              <CommentCard key={reply._id} comment={reply} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentCard;
