import { Link } from "react-router-dom";
import { FiEye, FiHeart, FiMessageCircle, FiEdit2 } from "react-icons/fi";

const RecentPostCard = ({ post }) => {
  const { slug, title, publishedAt, readingTime, views, likes, comments, coverGradient } = post;

  return (
    <article className="flex items-start gap-4 py-5 border-b border-zinc-800 last:border-0 group">
      {/* Cover placeholder */}
      <div
        className={`w-16 h-16 shrink-0 rounded-xl bg-linear-to-br ${coverGradient ?? "from-zinc-800 to-zinc-700"} border border-zinc-700/50`}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <Link
          to={`/article/${slug}`}
          className="text-sm font-semibold text-zinc-200 group-hover:text-blue-400 transition-colors leading-snug line-clamp-2 focus:outline-none focus-visible:underline"
        >
          {title}
        </Link>

        <div className="flex items-center gap-2 mt-1.5 text-xs text-zinc-500">
          <span>{publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span>{readingTime}</span>
        </div>

        <div className="flex items-center gap-4 mt-2.5 text-xs text-zinc-500">
          <span className="flex items-center gap-1">
            <FiEye aria-hidden="true" />
            <span aria-label={`${views} views`}>{views.toLocaleString()}</span>
          </span>
          <span className="flex items-center gap-1">
            <FiHeart aria-hidden="true" />
            <span aria-label={`${likes} likes`}>{likes}</span>
          </span>
          <span className="flex items-center gap-1">
            <FiMessageCircle aria-hidden="true" />
            <span aria-label={`${comments} comments`}>{comments}</span>
          </span>
        </div>
      </div>

      {/* Edit button */}
      <Link
        to={`/write?edit=${slug}`}
        onClick={(e) => e.stopPropagation()}
        className="shrink-0 flex items-center gap-1.5 text-xs text-zinc-500 hover:text-white border border-zinc-700 hover:border-zinc-500 px-2.5 py-1.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        aria-label={`Edit ${title}`}
      >
        <FiEdit2 aria-hidden="true" />
        <span className="hidden sm:inline">Edit</span>
      </Link>
    </article>
  );
};

export default RecentPostCard;
