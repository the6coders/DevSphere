import TagCard from "./TagCard";

/**
 * TagGrid — Responsive grid of TagCard components.
 *
 * Props:
 *   tags: Tag[]
 */
const TagGrid = ({ tags }) => {
  if (!tags?.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {tags.map((tag) => (
        <TagCard key={tag.slug} tag={tag} />
      ))}
    </div>
  );
};

export default TagGrid;
