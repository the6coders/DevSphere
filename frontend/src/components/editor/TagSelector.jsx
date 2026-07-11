import { useState } from "react";
import { FiX, FiPlus } from "react-icons/fi";

const AVAILABLE_TAGS = [
  "React", "JavaScript", "TypeScript", "Node.js", "Next.js",
  "CSS", "Tailwind", "MongoDB", "PostgreSQL", "GraphQL",
  "Python", "DevOps", "Docker", "AWS", "Performance",
  "Tutorial", "Open Source", "Career", "Architecture", "API",
];

const MAX_TAGS = 5;

/**
 * TagSelector — Searchable tag input with chip display.
 * Shows a dropdown of AVAILABLE_TAGS filtered by the current input.
 * Custom tags can also be added by pressing Enter.
 *
 * Props:
 *   tags:    string[]
 *   setTags: (tags: string[]) => void
 */
const TagSelector = ({ tags, setTags }) => {
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);

  const suggestions = AVAILABLE_TAGS.filter(
    (t) =>
      t.toLowerCase().includes(input.toLowerCase()) &&
      !tags.includes(t)
  );

  const addTag = (tag) => {
    const trimmed = tag.trim();
    if (!trimmed || tags.length >= MAX_TAGS || tags.includes(trimmed)) return;
    setTags([...tags, trimmed]);
    setInput("");
  };

  const removeTag = (tag) => setTags(tags.filter((t) => t !== tag));

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (input.trim()) addTag(input.trim());
    }
    if (e.key === "Backspace" && !input && tags.length) {
      removeTag(tags[tags.length - 1]);
    }
  };

  const isCustomInput =
    input.trim() &&
    !AVAILABLE_TAGS.some((t) => t.toLowerCase() === input.toLowerCase());

  return (
    <div className="mt-8 pb-8">
      <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
        Tags{" "}
        <span className="font-normal text-zinc-700">
          ({tags.length}/{MAX_TAGS})
        </span>
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {/* Selected tag chips */}
        {tags.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1.5 text-xs text-zinc-300 bg-zinc-800 border border-zinc-700 px-3 py-1.5 rounded-full"
          >
            #{tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              aria-label={`Remove tag ${tag}`}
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
              placeholder="Add a tag…"
              className="text-xs text-zinc-300 bg-transparent border border-zinc-700 focus:border-blue-500 px-3 py-1.5 rounded-full outline-none placeholder:text-zinc-600 w-28 transition-colors"
            />

            {/* Dropdown */}
            {open && (suggestions.length > 0 || isCustomInput) && (
              <div className="absolute top-full left-0 mt-1.5 bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden shadow-2xl z-20 min-w-45">
                {/* Custom tag option */}
                {isCustomInput && (
                  <button
                    type="button"
                    onMouseDown={() => addTag(input.trim())}
                    className="w-full text-left px-3 py-2.5 text-xs text-zinc-300 hover:bg-zinc-800 flex items-center gap-2 transition-colors"
                  >
                    <FiPlus className="text-zinc-500 shrink-0" />
                    Add &ldquo;{input.trim()}&rdquo;
                  </button>
                )}

                {/* Suggestions */}
                {suggestions.slice(0, 7).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onMouseDown={() => addTag(tag)}
                    className="w-full text-left px-3 py-2.5 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TagSelector;
