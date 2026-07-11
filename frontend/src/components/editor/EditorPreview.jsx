import PostHeader from "@/components/post/PostHeader";
import PostBody from "@/components/post/PostBody";
import TagList from "@/components/post/TagList";
import { parseMarkdown } from "@/utils/parseMarkdown";

const PREVIEW_AUTHOR = {
  name: "Current User",
  role: "Author",
  publication: null,
  timeAgo: "Just now",
  readTime: null,
};

/**
 * EditorPreview — Renders the article exactly as it would appear on PostDetail.
 * Uses the shared PostHeader, PostBody, and TagList components.
 *
 * Props:
 *   title: string
 *   body:  string  (raw Markdown)
 *   tags:  string[]
 */
const EditorPreview = ({ title, body, tags }) => {
  const content = parseMarkdown(body);

  if (!title && !body?.trim()) {
    return (
      <div className="flex items-center justify-center py-24">
        <p className="text-zinc-600 text-sm">Nothing to preview yet. Start writing!</p>
      </div>
    );
  }

  return (
    <div className="mt-4">
      <PostHeader author={PREVIEW_AUTHOR} />
      <PostBody
        title={title || "Untitled"}
        coverImage={null}
        content={content}
      />
      <TagList tags={tags} />
    </div>
  );
};

export default EditorPreview;
