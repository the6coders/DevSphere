import { useRef, useState } from "react";
import { FiImage, FiX, FiLink, FiUpload } from "react-icons/fi";

/**
 * CoverImageUploader — supports both URL paste and local file upload.
 *
 * Props:
 *   coverImage:   string | null  (preview URL)
 *   onChange:     (url: string | null) => void
 *   onFileChange: (file: File | null) => void  (optional, for actual upload)
 */
const CoverImageUploader = ({ coverImage, onChange, onFileChange }) => {
  const [showInput, setShowInput] = useState(false);
  const [urlValue,  setUrlValue]  = useState("");
  const fileRef = useRef(null);

  const handleApply = () => {
    const trimmed = urlValue.trim();
    if (trimmed) { onChange(trimmed); onFileChange?.(null); setUrlValue(""); }
    setShowInput(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter")  handleApply();
    if (e.key === "Escape") { setShowInput(false); setUrlValue(""); }
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    onChange(preview);
    onFileChange?.(file);
    e.target.value = "";
  };

  /* ── Image already set ─────────────────────────────────────── */
  if (coverImage) {
    return (
      <div className="relative w-full rounded-xl overflow-hidden mb-6 group">
        <img
          src={coverImage}
          alt="Article cover"
          className="w-full max-h-72 object-cover"
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => { setShowInput(true); setUrlValue(coverImage.startsWith("blob:") ? "" : coverImage); }}
            className="flex items-center gap-1.5 bg-zinc-800/90 hover:bg-zinc-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors"
          >
            <FiLink className="text-sm" /> Change URL
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 bg-zinc-800/90 hover:bg-zinc-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors"
          >
            <FiUpload className="text-sm" /> Upload file
          </button>
          <button
            type="button"
            onClick={() => { onChange(null); onFileChange?.(null); }}
            className="flex items-center gap-1.5 bg-zinc-800/90 hover:bg-red-600 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors"
          >
            <FiX className="text-sm" /> Remove
          </button>
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      </div>
    );
  }

  /* ── URL input visible ─────────────────────────────────────── */
  if (showInput) {
    return (
      <div className="flex items-center gap-2 mb-6">
        <FiLink className="text-zinc-500 shrink-0" />
        <input
          autoFocus
          type="url"
          value={urlValue}
          onChange={(e) => setUrlValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste an image URL and press Enter…"
          className="flex-1 bg-transparent border-b border-zinc-700 focus:border-blue-500 text-sm text-white placeholder:text-zinc-600 outline-none py-1 transition-colors"
        />
        <button type="button" onClick={handleApply} disabled={!urlValue.trim()}
          className="text-xs font-semibold text-blue-400 hover:text-blue-300 disabled:opacity-40 transition-colors"
        >Apply</button>
        <button type="button" onClick={() => { setShowInput(false); setUrlValue(""); }}
          className="text-zinc-600 hover:text-zinc-300 transition-colors" aria-label="Cancel"
        ><FiX className="text-sm" /></button>
      </div>
    );
  }

  /* ── Default: add cover buttons ────────────────────────────── */
  return (
    <div className="flex items-center gap-4 mb-5">
      <button type="button" onClick={() => setShowInput(true)}
        className="group flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-300 transition-colors"
      >
        <FiImage className="text-base group-hover:text-blue-400 transition-colors" />
        Add cover URL
      </button>
      <button type="button" onClick={() => fileRef.current?.click()}
        className="group flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-300 transition-colors"
      >
        <FiUpload className="text-base group-hover:text-blue-400 transition-colors" />
        Upload cover
      </button>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </div>
  );
};

export default CoverImageUploader;


/**
 * CoverImageUploader — Cover image section rendered at the top of the editor.
 * Shows a compact "Add cover" button when no image is set.
 * Shows the cover image preview with change/remove actions when an image is set.
 * Accepts a URL input (no backend required — paste any image URL).
 *
 * Props:
 *   coverImage: string | null
 *   onChange:   (url: string | null) => void
 */
// const CoverImageUploader = ({ coverImage, onChange }) => {
//   const [showInput, setShowInput] = useState(false);
//   const [urlValue, setUrlValue] = useState("");

//   const handleApply = () => {
//     const trimmed = urlValue.trim();
//     if (trimmed) {
//       onChange(trimmed);
//       setUrlValue("");
//     }
//     setShowInput(false);
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") handleApply();
//     if (e.key === "Escape") {
//       setShowInput(false);
//       setUrlValue("");
//     }
//   };

//   /* ── Image already set ─────────────────────────────────────── */
//   if (coverImage) {
//     return (
//       <div className="relative w-full rounded-xl overflow-hidden mb-6 group">
//         <img
//           src={coverImage}
//           alt="Article cover"
//           className="w-full max-h-72 object-cover"
//         />
//         {/* Overlay actions */}
//         <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
//           <button
//             type="button"
//             onClick={() => { setShowInput(true); setUrlValue(coverImage); }}
//             className="flex items-center gap-1.5 bg-zinc-800/90 hover:bg-zinc-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors"
//           >
//             <FiLink className="text-sm" />
//             Change URL
//           </button>
//           <button
//             type="button"
//             onClick={() => onChange(null)}
//             className="flex items-center gap-1.5 bg-zinc-800/90 hover:bg-red-600 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors"
//           >
//             <FiX className="text-sm" />
//             Remove
//           </button>
//         </div>
//       </div>
//     );
//   }

//   /* ── URL input visible ─────────────────────────────────────── */
//   if (showInput) {
//     return (
//       <div className="flex items-center gap-2 mb-6">
//         <FiLink className="text-zinc-500 shrink-0" />
//         <input
//           autoFocus
//           type="url"
//           value={urlValue}
//           onChange={(e) => setUrlValue(e.target.value)}
//           onKeyDown={handleKeyDown}
//           placeholder="Paste an image URL and press Enter…"
//           className="flex-1 bg-transparent border-b border-zinc-700 focus:border-blue-500 text-sm text-white placeholder:text-zinc-600 outline-none py-1 transition-colors"
//         />
//         <button
//           type="button"
//           onClick={handleApply}
//           disabled={!urlValue.trim()}
//           className="text-xs font-semibold text-blue-400 hover:text-blue-300 disabled:opacity-40 transition-colors"
//         >
//           Apply
//         </button>
//         <button
//           type="button"
//           onClick={() => { setShowInput(false); setUrlValue(""); }}
//           className="text-zinc-600 hover:text-zinc-300 transition-colors"
//           aria-label="Cancel"
//         >
//           <FiX className="text-sm" />
//         </button>
//       </div>
//     );
//   }

//   /* ── Default: add cover button ─────────────────────────────── */
//   return (
//     <button
//       type="button"
//       onClick={() => setShowInput(true)}
//       className="group flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-300 mb-5 transition-colors"
//     >
//       <FiImage className="text-base group-hover:text-blue-400 transition-colors" />
//       Add cover image
//     </button>
//   );
// };

// export default CoverImageUploader;
