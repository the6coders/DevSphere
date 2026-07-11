import { FiHash } from "react-icons/fi";

/**
 * EmptyTags — Shown when no tags match the current search query.
 *
 * Props:
 *   query: string
 */
const EmptyTags = ({ query }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <FiHash className="text-zinc-700 text-4xl mb-4" aria-hidden="true" />
    <p className="text-white font-semibold mb-1">No topics found</p>
    <p className="text-zinc-500 text-sm">
      {query ? `No topics match "${query}". Try a different search term.` : "No topics are available yet."}
    </p>
  </div>
);

export default EmptyTags;
