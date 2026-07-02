import { Link, useNavigate } from "react-router-dom";
import { FiHeart, FiMessageCircle } from "react-icons/fi";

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

const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const getAvatarColor = (name) => {
  const sum = name
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
};

const PostCard = ({ post }) => {
  const { id, title, excerpt, authorName, publication, timeAgo, tags, likes, comments } = post;
  const navigate = useNavigate();

  const initials = getInitials(authorName);
  const avatarColor = getAvatarColor(authorName);

  return (
    <article
      className="group py-6 px-4 -mx-4 border-b border-zinc-800 hover:bg-zinc-900/40 rounded-xl transition-colors duration-150 cursor-pointer"
      onClick={() => navigate(`/post/${id}`)}
    >

      {/* Header — avatar · author · publication · time */}
      <div className="flex items-center gap-2.5 mb-3">
        <div
          className={`w-8 h-8 rounded-full ${avatarColor} flex items-center justify-center shrink-0`}
          aria-hidden="true"
        >
          <span className="text-white text-xs font-bold leading-none">{initials}</span>
        </div>

        <div className="flex items-center gap-1.5 text-sm flex-wrap leading-none">
          <span className="text-zinc-300 font-medium">{authorName}</span>

          {publication && (
            <>
              <span className="text-zinc-700">in</span>
              <span className="text-zinc-400 hover:text-white transition-colors">
                {publication}
              </span>
            </>
          )}

          <span className="text-zinc-700">·</span>
          <span className="text-zinc-600 text-xs">{timeAgo}</span>
        </div>
      </div>

      {/* Body — title + excerpt */}
      <h2 className="text-base font-bold leading-snug mb-2">
        <Link
          to={`/post/${id}`}
          onClick={(e) => e.stopPropagation()}
          className="text-white group-hover:text-blue-400 transition-colors duration-150"
        >
          {title}
        </Link>
      </h2>

      <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed mb-4">
        {excerpt}
      </p>

      {/* Footer — tags · likes · comments */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 flex-wrap">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs text-zinc-400 bg-zinc-800 hover:bg-zinc-700 hover:text-zinc-200 rounded-full transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            className="flex items-center gap-1.5 text-zinc-600 hover:text-pink-400 transition-colors text-sm"
            aria-label={`${likes} likes`}
            type="button"
            onClick={(e) => e.stopPropagation()}
          >
            <FiHeart className="text-base" />
            <span>{likes}</span>
          </button>

          <button
            className="flex items-center gap-1.5 text-zinc-600 hover:text-blue-400 transition-colors text-sm"
            aria-label={`${comments} comments`}
            type="button"
            onClick={(e) => e.stopPropagation()}
          >
            <FiMessageCircle className="text-base" />
            <span>{comments}</span>
          </button>
        </div>
      </div>

    </article>
  );
};

export default PostCard;
