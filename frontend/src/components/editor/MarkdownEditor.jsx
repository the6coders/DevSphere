import { forwardRef } from "react";

/**
 * MarkdownEditor — Raw Markdown textarea.
 * Exposes its ref so EditorToolbar can manipulate the selection.
 *
 * Props:
 *   value:    string
 *   onChange: (value: string) => void
 */
const MarkdownEditor = forwardRef(({ value, onChange }, ref) => {
  return (
    <textarea
      ref={ref}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Write your article in Markdown…"
      spellCheck
      className="w-full min-h-[55vh] bg-transparent text-zinc-300 text-base leading-7 resize-none outline-none font-mono placeholder:text-zinc-700"
      aria-label="Article body"
    />
  );
});

MarkdownEditor.displayName = "MarkdownEditor";

export default MarkdownEditor;
