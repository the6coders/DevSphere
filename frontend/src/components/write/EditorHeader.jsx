import { Link } from "react-router-dom";
import { FiArrowLeft, FiEdit2, FiEye } from "react-icons/fi";

/**
 * EditorHeader — Sticky top bar for the Write page.
 *
 * Props:
 *   mode:       "write" | "preview"
 *   setMode:    (mode: string) => void
 *   isDirty:    boolean  — true when unsaved changes exist
 *   onPublish:  () => void  — scrolls to publish actions
 */
const EditorHeader = ({ mode, setMode, isDirty, onPublish }) => (
  <header className="h-14 sticky top-0 z-50 border-b border-zinc-800 bg-[#0d1117]/95 backdrop-blur-sm flex items-center px-4 sm:px-6 gap-3 shrink-0">

    {/* Logo + back */}
    <Link
      to="/"
      className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors shrink-0"
      aria-label="Back to home"
    >
      <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center shrink-0">
        <span className="text-white font-bold text-xs leading-none">D</span>
      </div>
      <FiArrowLeft className="text-sm" />
    </Link>

    {/* Save status */}
    <span className="hidden sm:block text-xs text-zinc-600 select-none">
      {isDirty ? "Unsaved changes" : "All changes saved"}
    </span>

    <div className="flex-1" />

    {/* Write / Preview toggle */}
    <div
      className="flex items-center bg-zinc-800 rounded-lg p-0.5"
      role="group"
      aria-label="Editor mode"
    >
      <button
        type="button"
        onClick={() => setMode("write")}
        aria-pressed={mode === "write"}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
          mode === "write"
            ? "bg-zinc-700 text-white"
            : "text-zinc-400 hover:text-white"
        }`}
      >
        <FiEdit2 className="text-xs" />
        Write
      </button>
      <button
        type="button"
        onClick={() => setMode("preview")}
        aria-pressed={mode === "preview"}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
          mode === "preview"
            ? "bg-zinc-700 text-white"
            : "text-zinc-400 hover:text-white"
        }`}
      >
        <FiEye className="text-xs" />
        Preview
      </button>
    </div>

    {/* Publish */}
    <button
      type="button"
      onClick={onPublish}
      className="bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      Publish
    </button>
  </header>
);

export default EditorHeader;
