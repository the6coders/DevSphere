import { Link, useNavigate } from "react-router-dom";
import { FiHeart, FiMessageCircle } from "react-icons/fi";

/**
 * ProfilePostCard — Lightweight post card for use on profile pages.
 * Omits the author row since the author is implied by the profile context.
 *
 * Props:
 *   post: { id, title, excerpt, timeAgo, tags, likes, comments }
 */
const ProfilePostCard = ({ post }) => {
  const { id, title, excerpt, timeAgo, tags, likes, comments } = post;
  const navigate = useNavigate();

  return (
    <article
      className="group py-5 px-4 -mx-4 border-b border-zinc-800 hover:bg-zinc-900/40 rounded-xl transition-colors duration-150 cursor-pointer"
      onClick={() => navigate(`/post/${id}`)}
    >
      {/* Time */}
      <p className="text-xs text-zinc-600 mb-2">{timeAgo}</p>

      {/* Title */}
      <h3 className="text-base font-bold leading-snug mb-2">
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
        <div className="flex flex-wrap items-center gap-1.5">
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

export default ProfilePostCard;
