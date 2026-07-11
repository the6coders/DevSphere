/**
 * Renders a single content block based on its type.
 * Supported types: paragraph | heading | list | quote | code
 */
const renderBlock = (block, idx) => {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={idx} className="text-zinc-300 leading-7 text-base">
          {block.text}
        </p>
      );

    case "heading": {
      const headingStyles = {
        2: "text-2xl font-bold text-white mt-10 mb-3 leading-snug",
        3: "text-xl font-semibold text-white mt-8 mb-2 leading-snug",
      };
      const cls = headingStyles[block.level] ?? headingStyles[2];
      if (block.level === 2)
        return <h2 key={idx} className={cls}>{block.text}</h2>;
      if (block.level === 3)
        return <h3 key={idx} className={cls}>{block.text}</h3>;
      return <h4 key={idx} className="text-lg font-semibold text-white mt-6 mb-2">{block.text}</h4>;
    }

    case "list":
      return (
        <ul key={idx} className="list-disc list-outside pl-5 space-y-2 text-zinc-300 text-base">
          {block.items.map((item, i) => (
            <li key={i} className="leading-7">
              {item}
            </li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <blockquote
          key={idx}
          className="border-l-4 border-blue-500 pl-5 my-2 italic text-zinc-400 text-base leading-7"
        >
          {block.text}
        </blockquote>
      );

    case "code":
      return (
        <div key={idx} className="rounded-xl overflow-hidden my-2 border border-zinc-700/60">
          {block.language && (
            <div className="bg-zinc-800 px-4 py-2 flex items-center border-b border-zinc-700/60">
              <span className="text-xs text-zinc-400 font-mono">{block.language}</span>
            </div>
          )}
          <pre className="bg-[#161b22] px-5 py-4 overflow-x-auto">
            <code className="text-sm text-zinc-300 font-mono leading-relaxed whitespace-pre">
              {block.code}
            </code>
          </pre>
        </div>
      );

    default:
      return null;
  }
};

/**
 * PostBody — Renders article title, optional cover image, and structured content blocks.
 *
 * Props:
 *   title:       string
 *   coverImage:  string | null
 *   content:     Array<ContentBlock>
 *
 * ContentBlock shapes are handled by renderBlock above.
 * This component is structured to accept Markdown-rendered content in the future
 * by swapping `content` for a `body` string prop and replacing renderBlock with
 * a Markdown renderer (e.g. react-markdown).
 */
const PostBody = ({ title, coverImage, content }) => {
  return (
    <div>
      {/* Article title */}
      <h1 className="text-3xl md:text-[2.15rem] font-extrabold text-white leading-tight tracking-tight mb-6">
        {title}
      </h1>

      {/* Cover image (optional) */}
      {coverImage && (
        <img
          src={coverImage}
          alt={title}
          className="w-full rounded-xl object-cover mb-8 max-h-105"
        />
      )}

      {/* Content blocks */}
      <div className="space-y-5">
        {content.map((block, idx) => renderBlock(block, idx))}
      </div>
    </div>
  );
};

export default PostBody;
