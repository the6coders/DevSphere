import { useRef } from "react";
import { FiLink, FiCode, FiList, FiImage } from "react-icons/fi";

/* ── Format insertion logic ─────────────────────────────────────────────── */

const applyFormat = (ref, body, setBody, format) => {
  const el = ref.current;
  if (!el) return;

  const start = el.selectionStart;
  const end = el.selectionEnd;
  const selected = body.slice(start, end);

  let insertion = "";
  let cursorOffset = 0;

  switch (format) {
    case "bold":
      insertion = `**${selected || "bold text"}**`;
      cursorOffset = selected ? insertion.length : 2;
      break;
    case "italic":
      insertion = `_${selected || "italic text"}_`;
      cursorOffset = selected ? insertion.length : 1;
      break;
    case "link":
      insertion = selected ? `[${selected}](url)` : `[link text](url)`;
      cursorOffset = insertion.length;
      break;
    case "code":
      insertion = selected?.includes("\n")
        ? `\`\`\`\n${selected}\n\`\`\``
        : `\`${selected || "code"}\``;
      cursorOffset = insertion.length;
      break;
    case "quote":
      insertion = `> ${selected || "quote text"}`;
      cursorOffset = insertion.length;
      break;
    case "list":
      insertion = selected
        ? selected.split("\n").map((l) => `- ${l}`).join("\n")
        : "- List item\n- List item";
      cursorOffset = insertion.length;
      break;
    case "image":
      insertion = `![alt text](image-url)`;
      cursorOffset = insertion.length;
      break;
    default:
      return;
  }

  const newBody = body.slice(0, start) + insertion + body.slice(end);
  setBody(newBody);

  requestAnimationFrame(() => {
    el.focus();
    el.setSelectionRange(start + cursorOffset, start + cursorOffset);
  });
};

/* ── Toolbar button ─────────────────────────────────────────────────────── */

const ToolbarBtn = ({ onClick, title, children }) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    aria-label={title}
    className="flex items-center justify-center w-8 h-8 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
  >
    {children}
  </button>
);

const Divider = () => (
  <span className="w-px h-5 bg-zinc-700 mx-1 shrink-0" aria-hidden="true" />
);

/* ── Main component ─────────────────────────────────────────────────────── */

/**
 * MarkdownEditor — Self-contained editor with bundled formatting toolbar.
 * Manages the textarea ref internally so the parent only needs value + onChange.
 *
 * Props:
 *   value:    string
 *   onChange: (value: string) => void
 */
const MarkdownEditor = ({ value, onChange }) => {
  const textareaRef = useRef(null);
  const fmt = (format) => applyFormat(textareaRef, value, onChange, format);

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 flex-wrap border-y border-zinc-800 py-2 mb-4">
        <ToolbarBtn onClick={() => fmt("bold")} title="Bold (**text**)">
          <span className="font-extrabold text-sm leading-none">B</span>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => fmt("italic")} title="Italic (_text_)">
          <span className="italic font-semibold text-sm leading-none">I</span>
        </ToolbarBtn>
        <Divider />
        <ToolbarBtn onClick={() => fmt("link")} title="Link ([text](url))">
          <FiLink className="text-base" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => fmt("code")} title="Code">
          <FiCode className="text-base" />
        </ToolbarBtn>
        <Divider />
        <ToolbarBtn onClick={() => fmt("quote")} title='Blockquote (> text)'>
          <span className="text-base font-bold leading-none">&ldquo;</span>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => fmt("list")} title="Unordered list">
          <FiList className="text-base" />
        </ToolbarBtn>
        <Divider />
        <ToolbarBtn onClick={() => fmt("image")} title="Image (![alt](url))">
          <FiImage className="text-base" />
        </ToolbarBtn>
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write your article in Markdown…"
        spellCheck
        aria-label="Article body"
        className="w-full min-h-96 bg-transparent text-zinc-300 text-base leading-7 resize-none outline-none font-mono placeholder:text-zinc-700"
      />
    </div>
  );
};

export default MarkdownEditor;
