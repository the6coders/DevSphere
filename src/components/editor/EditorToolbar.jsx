import { FiLink, FiCode, FiList, FiImage } from "react-icons/fi";

/**
 * Inserts or wraps markdown syntax around the current textarea selection.
 * Falls back to placeholder text when nothing is selected.
 */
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
      if (selected.includes("\n")) {
        insertion = `\`\`\`\n${selected}\n\`\`\``;
      } else {
        insertion = `\`${selected || "code"}\``;
      }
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

const ToolbarButton = ({ onClick, title, children }) => (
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

/**
 * EditorToolbar — Markdown formatting buttons.
 *
 * Props:
 *   textareaRef: React ref pointing to the MarkdownEditor textarea
 *   body:        string  (current editor content)
 *   setBody:     (value: string) => void
 */
const EditorToolbar = ({ textareaRef, body, setBody }) => {
  const fmt = (format) => applyFormat(textareaRef, body, setBody, format);

  return (
    <div className="flex items-center gap-0.5 flex-wrap border-y border-zinc-800 py-2 mb-4">
      {/* Text style */}
      <ToolbarButton onClick={() => fmt("bold")} title="Bold (**text**)">
        <span className="font-extrabold text-sm leading-none">B</span>
      </ToolbarButton>
      <ToolbarButton onClick={() => fmt("italic")} title="Italic (_text_)">
        <span className="italic font-semibold text-sm leading-none">I</span>
      </ToolbarButton>

      <Divider />

      {/* Inline elements */}
      <ToolbarButton onClick={() => fmt("link")} title="Link ([text](url))">
        <FiLink className="text-base" />
      </ToolbarButton>
      <ToolbarButton onClick={() => fmt("code")} title="Code (` `)">
        <FiCode className="text-base" />
      </ToolbarButton>

      <Divider />

      {/* Block elements */}
      <ToolbarButton onClick={() => fmt("quote")} title="Blockquote (> text)">
        <span className="text-base font-bold leading-none">&ldquo;</span>
      </ToolbarButton>
      <ToolbarButton onClick={() => fmt("list")} title="Unordered list (- item)">
        <FiList className="text-base" />
      </ToolbarButton>

      <Divider />

      {/* Media */}
      <ToolbarButton onClick={() => fmt("image")} title="Image (![alt](url))">
        <FiImage className="text-base" />
      </ToolbarButton>
    </div>
  );
};

export default EditorToolbar;
