const FILTERS = ["All", "Posts", "Authors", "Tags"];

/**
 * SearchFilters — Pill-style filter tabs.
 *
 * Props:
 *   filter:   string  (active filter)
 *   onSelect: (filter: string) => void
 *   counts:   { Posts: number, Authors: number, Tags: number }
 */
const SearchFilters = ({ filter, onSelect, counts = {} }) => (
  <div
    className="flex items-center gap-2 flex-wrap mt-4"
    role="group"
    aria-label="Filter search results"
  >
    {FILTERS.map((f) => {
      const isActive = filter === f;
      const count = f !== "All" ? counts[f] : null;

      return (
        <button
          key={f}
          type="button"
          onClick={() => onSelect(f)}
          aria-pressed={isActive}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
            isActive
              ? "bg-blue-600 border-blue-600 text-white"
              : "bg-zinc-800/60 border-zinc-700 text-zinc-400 hover:bg-zinc-700 hover:text-white hover:border-zinc-600"
          }`}
        >
          {f}
          {count != null && (
            <span
              className={`text-xs font-normal ${
                isActive ? "text-blue-200" : "text-zinc-600"
              }`}
            >
              {count}
            </span>
          )}
        </button>
      );
    })}
  </div>
);

export default SearchFilters;
