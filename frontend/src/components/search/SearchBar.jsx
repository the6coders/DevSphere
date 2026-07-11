import { useRef, useEffect } from "react";
import { FiSearch, FiX } from "react-icons/fi";

/**
 * SearchBar — Autofocusing search input with clear button.
 *
 * Props:
 *   query:    string
 *   onChange: (value: string) => void
 */
const SearchBar = ({ query, onChange }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="relative">
      <FiSearch
        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 text-lg pointer-events-none"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search posts, authors, tags…"
        aria-label="Search DevSphere"
        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-12 pr-12 py-3.5 text-white text-base placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors"
      />
      {query && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200 transition-colors"
        >
          <FiX className="text-lg" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
