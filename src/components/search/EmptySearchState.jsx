import { FiSearch } from "react-icons/fi";

/**
 * EmptySearchState — Shown when a search query returns no results.
 *
 * Props:
 *   query:  string
 *   filter: string  (active filter label for contextual message)
 */
const EmptySearchState = ({ query, filter = "All" }) => {
  const subject =
    filter === "All" ? "results" : filter.toLowerCase();

  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
      <div className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center mb-2">
        <FiSearch className="text-2xl text-zinc-600" aria-hidden="true" />
      </div>

      <p className="text-white font-semibold text-base">
        No {subject} found
      </p>

      <p className="text-zinc-500 text-sm max-w-xs leading-relaxed">
        {query
          ? `Nothing matched "${query}". Try different keywords or check the spelling.`
          : `Start typing to search across posts, authors, and tags.`}
      </p>
    </div>
  );
};

export default EmptySearchState;
