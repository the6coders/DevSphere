import { Link } from "react-router-dom";
import { FiTrendingUp } from "react-icons/fi";

/**
 * TrendingTags — Horizontal scroll strip of the most-posted tags.
 *
 * Props:
 *   tags: Tag[]  (already sorted by postCount desc, max 6)
 */
const TrendingTags = ({ tags }) => {
  if (!tags?.length) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <FiTrendingUp className="text-blue-400 text-base" aria-hidden="true" />
        <h2 className="text-sm font-semibold text-white">Trending Topics</h2>
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        {tags.map((tag) => (
          <Link
            key={tag.slug}
            to={`/tags/${tag.slug}`}
            className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 px-3 py-2 rounded-xl transition-colors group"
          >
            <div className={`w-5 h-5 rounded-md ${tag.color} flex items-center justify-center shrink-0`} aria-hidden="true">
              <span className="text-white font-bold text-[9px] leading-none">{tag.name[0].toUpperCase()}</span>
            </div>
            <span className="text-zinc-300 text-xs font-medium group-hover:text-white transition-colors">#{tag.name}</span>
            <span className="text-zinc-600 text-xs">{tag.postCount.toLocaleString()}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default TrendingTags;
