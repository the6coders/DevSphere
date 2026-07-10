import { Link } from "react-router-dom";

/**
 * TagList — Renders article tags as pill chips.
 * Accepts both string tags and backend tag objects { name, slug }.
 */
const TagList = ({ tags }) => {
  if (!tags?.length) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-8 mb-2">
      {tags.map((tag) => {
        const name = typeof tag === "string" ? tag : tag.name;
        const tagSlug = typeof tag === "string" ? tag.toLowerCase() : tag.slug;
        const key = typeof tag === "string" ? tag : (tag._id ?? tag.name);
        return (
          <Link
            key={key}
            to={`/tags/${tagSlug}`}
            className="text-xs text-zinc-300 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-500 px-3 py-1.5 rounded-full transition-colors"
          >
            #{name}
          </Link>
        );
      })}
    </div>
  );
};

export default TagList;
