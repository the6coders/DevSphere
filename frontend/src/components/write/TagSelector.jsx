import { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";
import { useTagStore } from "@/store/tagStore";

const MAX_TAGS = 5;

/**
 * TagSelector — Searchable tag picker backed by real backend tags.
 *
 * Props:
 *   tags:    { _id, name, slug }[]   (selected tag objects)
 *   setTags: (tags) => void
 */
const TagSelector = ({ tags, setTags }) => {
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);

  const { tags: availableTags, fetchTags } = useTagStore();

  useEffect(() => {
    if (!availableTags.length) fetchTags();
  }, [availableTags.length, fetchTags]);

  const suggestions = availableTags.filter((t) => t.name.toLowerCase().includes(input.toLowerCase()) && !tags.some((s) => s._id === t._id));

  const addTag = (tag) => {
    if (!tag || tags.length >= MAX_TAGS || tags.some((s) => s._id === tag._id)) return;
    setTags([...tags, { _id: tag._id, name: tag.name, slug: tag.slug }]);
    setInput("");
  };

  const removeTag = (id) => setTags(tags.filter((t) => t._id !== id));

  const handleKeyDown = (e) => {
    if (e.key === "Backspace" && !input && tags.length) removeTag(tags[tags.length - 1]._id);
  };

  return (
    <div className="mt-6 pb-2">
      <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
        Tags{" "}
        <span className="font-normal text-zinc-700">
          ({tags.length}/{MAX_TAGS})
        </span>
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {/* Selected chips */}
        {tags.map((tag) => (
          <span
            key={tag._id}
            className="flex items-center gap-1.5 text-xs text-zinc-300 bg-zinc-800 border border-zinc-700 px-3 py-1.5 rounded-full"
          >
            #{tag.name}
            <button
              type="button"
              onClick={() => removeTag(tag._id)}
              aria-label={`Remove tag ${tag.name}`}
              className="text-zinc-500 hover:text-white transition-colors"
            >
              <FiX className="text-xs" />
            </button>
          </span>
        ))}

        {/* Input */}
        {tags.length < MAX_TAGS && (
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setOpen(true)}
              onBlur={() => setTimeout(() => setOpen(false), 150)}
              placeholder="Search tags…"
              className="text-xs text-zinc-300 bg-transparent border border-zinc-700 focus:border-blue-500 px-3 py-1.5 rounded-full outline-none placeholder:text-zinc-600 w-28 transition-colors"
            />

            {open && suggestions.length > 0 && (
              <div className="absolute top-full left-0 mt-1.5 bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden shadow-2xl z-20 min-w-45">
                {suggestions.slice(0, 7).map((tag) => (
                  <button
                    key={tag._id}
                    type="button"
                    onMouseDown={() => addTag(tag)}
                    className="w-full text-left px-3 py-2.5 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                  >
                    #{tag.name}
                  </button>
                ))}
              </div>
            )}

            {open && !suggestions.length && input && (
              <div className="absolute top-full left-0 mt-1.5 bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden shadow-2xl z-20 min-w-45">
                <p className="px-3 py-2.5 text-xs text-zinc-600">No matching tags</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TagSelector;
