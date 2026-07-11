import { Link } from "react-router-dom";
import { FiClock } from "react-icons/fi";

const AVATAR_COLORS = [
  "bg-blue-600", "bg-purple-600", "bg-emerald-600",
  "bg-orange-500", "bg-pink-600", "bg-teal-600",
];

const getAvatarColor = (name) => {
  const sum = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
};

const getInitials = (name) =>
  name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

const ReadingHistory = ({ items = [] }) => {
  if (items.length === 0) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center">
        <FiClock className="text-4xl text-zinc-600 mx-auto mb-3" aria-hidden="true" />
        <p className="text-zinc-400 font-medium">No reading history yet</p>
        <p className="text-zinc-600 text-sm mt-1">Articles you read will appear here.</p>
      </div>
    );
  }

  return (
    <div
      className="bg-zinc-900 border border-zinc-800 rounded-2xl divide-y divide-zinc-800"
      role="list"
      aria-label="Reading history"
    >
      {items.map((item) => (
        <article
          key={item.id}
          className="flex items-start gap-3 px-6 py-4 hover:bg-zinc-800/40 transition-colors"
          role="listitem"
        >
          {/* Author avatar */}
          <div
            className={`w-8 h-8 rounded-full ${getAvatarColor(item.authorName)} flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5`}
            aria-hidden="true"
          >
            {getInitials(item.authorName)}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <Link
              to={`/article/${item.slug}`}
              className="text-sm font-medium text-zinc-200 hover:text-blue-400 transition-colors line-clamp-2 leading-snug focus:outline-none focus-visible:underline"
            >
              {item.title}
            </Link>
            <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500">
              <span>{item.authorName}</span>
              <span aria-hidden="true">·</span>
              <span>{item.readingTime}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {item.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs text-zinc-400 bg-zinc-800 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Time read */}
          <span className="shrink-0 text-xs text-zinc-600 mt-0.5 whitespace-nowrap">
            {item.readAt}
          </span>
        </article>
      ))}
    </div>
  );
};

export default ReadingHistory;
