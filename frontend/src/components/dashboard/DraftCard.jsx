import { Link } from "react-router-dom";
import { FiClock } from "react-icons/fi";

const DraftCard = ({ draft }) => {
  const { id, title, lastEdited, wordCount } = draft;

  return (
    <article className="flex items-start justify-between gap-4 py-5 border-b border-zinc-800 last:border-0">
      <div className="flex-1 min-w-0">
        {/* Draft badge */}
        <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-medium px-2 py-0.5 rounded-full mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" aria-hidden="true" />
          Draft
        </span>

        <h3 className="text-sm font-semibold text-zinc-200 leading-snug line-clamp-2">
          {title}
        </h3>

        <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
          <span className="flex items-center gap-1">
            <FiClock className="shrink-0" aria-hidden="true" />
            Edited {lastEdited}
          </span>
          {wordCount && (
            <>
              <span aria-hidden="true">·</span>
              <span>{wordCount.toLocaleString()} words</span>
            </>
          )}
        </div>
      </div>

      {/* Continue editing */}
      <Link
        to={`/write?draft=${id}`}
        className="shrink-0 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white text-xs font-medium px-3 py-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap"
        aria-label={`Continue editing: ${title}`}
      >
        Continue Editing
      </Link>
    </article>
  );
};

export default DraftCard;
