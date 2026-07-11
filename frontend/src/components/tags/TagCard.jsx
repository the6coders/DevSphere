import { Link } from "react-router-dom";
import { FiFileText, FiUsers } from "react-icons/fi";

/**
 * TagCard — Displays a single tag with icon, name, description, stats, and a follow button.
 *
 * Props:
 *   tag: { slug, name, description, postCount, followers, color, featured? }
 */
const TagCard = ({ tag }) => {
  const { slug, name, description, postCount, followers, color, featured } = tag;

  return (
    <Link
      to={`/tags/${slug}`}
      className="group flex flex-col bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl p-5 transition-all duration-150"
    >
      {/* Top row — icon + featured badge */}
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shrink-0`} aria-hidden="true">
          <span className="text-white font-bold text-base leading-none">{name[0].toUpperCase()}</span>
        </div>

        {featured && (
          <span className="text-xs text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-2 py-0.5 rounded-full font-medium">
            Featured
          </span>
        )}
      </div>

      {/* Name */}
      <h3 className="text-white font-semibold text-sm mb-1.5 group-hover:text-blue-400 transition-colors">#{name}</h3>

      {/* Description */}
      <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2 flex-1 mb-4">{description}</p>

      {/* Footer — stats + follow */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-zinc-600">
          <span className="flex items-center gap-1">
            <FiFileText className="text-xs" />
            {postCount.toLocaleString()} posts
          </span>
          <span className="flex items-center gap-1">
            <FiUsers className="text-xs" />
            {followers.toLocaleString()}
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => e.preventDefault()}
          className="text-xs font-medium text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-500 px-3 py-1 rounded-lg transition-colors"
        >
          Follow
        </button>
      </div>
    </Link>
  );
};

export default TagCard;
