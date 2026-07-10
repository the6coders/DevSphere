import { FiSearch } from "react-icons/fi";

/**
 * TagHeader — Page title, subtitle, and search input.
 *
 * Props:
 *   search:   string
 *   onSearch: (value: string) => void
 */
const TagHeader = ({ search, onSearch }) => (
  <div className="mb-8">
    <h1 className="text-2xl font-bold text-white mb-1">Explore Topics</h1>
    <p className="text-zinc-500 text-sm mb-5">Discover tags and topics to personalise your feed.</p>

    <div className="relative max-w-md">
      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm pointer-events-none" />
      <input
        type="search"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search topics…"
        className="w-full bg-zinc-900 border border-zinc-700 focus:border-blue-500 text-white placeholder:text-zinc-500 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition-colors"
        aria-label="Search topics"
      />
    </div>
  </div>
);

export default TagHeader;
