import { Link, useNavigate } from "react-router-dom";
import { FiHeart, FiMessageCircle } from "react-icons/fi";
import { toUsername } from "@/utils/userUtils";

const AVATAR_COLORS = [
  "bg-blue-600", "bg-purple-600", "bg-emerald-600", "bg-orange-500",
  "bg-pink-600", "bg-teal-600", "bg-yellow-600", "bg-rose-600",
];

const getInitials = (name) =>
  name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

const getAvatarColor = (name) => {
  const sum = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
};

/**
 * SearchResultCard — Compact post card optimised for search result lists.
 * Includes author row (unlike ProfilePostCard) for cross-context clarity.
 *
 * Props:
 *   post: { id, title, excerpt, authorName, timeAgo, tags, likes, comments }
 */
const SearchResultCard = ({ post }) => {
  const { id, title, excerpt, authorName, timeAgo, tags, likes, comments } = post;
  const navigate = useNavigate();

  const initials = getInitials(authorName);
  const avatarColor = getAvatarColor(authorName);

  return (
    <article
      className="group py-5 px-4 -mx-4 border-b border-zinc-800 hover:bg-zinc-900/40 rounded-xl transition-colors duration-150 cursor-pointer"
      onClick={() => navigate(`/post/${id}`)}
    >
      {/* Author row */}
      <div className="flex items-center gap-2 mb-3">
        <Link
          to={`/profile/${toUsername(authorName)}`}
          onClick={(e) => e.stopPropagation()}
          className={`w-6 h-6 rounded-full ${avatarColor} flex items-center justify-center shrink-0`}
          aria-label={`${authorName}'s profile`}
        >
          <span className="text-white text-xs font-bold leading-none">{initials}</span>
        </Link>
        <Link
          to={`/profile/${toUsername(authorName)}`}
          onClick={(e) => e.stopPropagation()}
          className="text-xs text-zinc-400 hover:text-white font-medium transition-colors"
        >
          {authorName}
        </Link>
        <span className="text-zinc-700 text-xs" aria-hidden="true">·</span>
        <span className="text-xs text-zinc-600">{timeAgo}</span>
      </div>

      {/* Title */}
      <h3 className="text-base font-bold leading-snug mb-1.5">
        <Link
          to={`/post/${id}`}
          onClick={(e) => e.stopPropagation()}
          className="text-white group-hover:text-blue-400 transition-colors duration-150"
        >
          {title}
        </Link>
      </h3>

      {/* Excerpt */}
      <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed mb-4">
        {excerpt}
      </p>

      {/* Footer — tags · stats */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs text-zinc-400 bg-zinc-800 hover:bg-zinc-700 hover:text-zinc-200 rounded-full transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs text-zinc-600 shrink-0">
          <span className="flex items-center gap-1">
            <FiHeart className="text-xs" aria-hidden="true" />
            {likes}
          </span>
          <span className="flex items-center gap-1">
            <FiMessageCircle className="text-xs" aria-hidden="true" />
            {comments}
          </span>
        </div>
      </div>
    </article>
  );
};

export default SearchResultCard;
