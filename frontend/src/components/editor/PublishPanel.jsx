import { useState } from "react";
import { FiX, FiImage } from "react-icons/fi";

/**
 * PublishPanel — Right slide-over with article publishing options.
 * All actions are non-functional (no backend yet).
 *
 * Props:
 *   open:    boolean
 *   onClose: () => void
 *   title:   string
 *   tags:    string[]
 */
const PublishPanel = ({ open, onClose, title, tags }) => {
  const [metaDesc, setMetaDesc] = useState("");
  const [canonicalUrl, setCanonicalUrl] = useState("");

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="publish-panel-heading"
        className="fixed top-0 right-0 h-full w-full max-w-md bg-[#161b22] border-l border-zinc-700 z-50 flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-700 shrink-0">
          <h2
            id="publish-panel-heading"
            className="text-white font-semibold text-base"
          >
            Publish Article
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close publish panel"
            className="text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-zinc-700 transition-colors"
          >
            <FiX className="text-lg" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

          {/* Cover image */}
          <section aria-labelledby="cover-label">
            <p
              id="cover-label"
              className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2"
            >
              Cover Image
            </p>
            <div className="w-full h-36 rounded-xl border-2 border-dashed border-zinc-700 hover:border-zinc-500 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors group">
              <FiImage className="text-2xl text-zinc-600 group-hover:text-zinc-400 transition-colors" />
              <p className="text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors text-center px-4">
                Click to upload a cover image
              </p>
            </div>
          </section>

          {/* Title preview */}
          {title && (
            <section>
              <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">
                Title Preview
              </p>
              <p className="text-sm text-white font-semibold leading-snug">{title}</p>
            </section>
          )}

          {/* Tags preview */}
          {tags.length > 0 && (
            <section>
              <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">
                Tags
              </p>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-zinc-300 bg-zinc-800 border border-zinc-700 px-3 py-1.5 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Meta description */}
          <section>
            <label
              htmlFor="meta-desc"
              className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2"
            >
              Meta Description
            </label>
            <textarea
              id="meta-desc"
              value={metaDesc}
              onChange={(e) => setMetaDesc(e.target.value)}
              placeholder="A short description for search engines…"
              rows={3}
              maxLength={160}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors"
            />
            <p className="text-right text-xs text-zinc-600 mt-1">
              {metaDesc.length}/160
            </p>
          </section>

          {/* Canonical URL */}
          <section>
            <label
              htmlFor="canonical-url"
              className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2"
            >
              Canonical URL{" "}
              <span className="normal-case font-normal text-zinc-600">
                (optional)
              </span>
            </label>
            <input
              id="canonical-url"
              type="url"
              value={canonicalUrl}
              onChange={(e) => setCanonicalUrl(e.target.value)}
              placeholder="https://yourblog.com/original-post"
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors"
            />
          </section>
        </div>

        {/* Footer actions */}
        <div className="px-6 py-5 border-t border-zinc-700 flex flex-col gap-3 shrink-0">
          <button
            type="button"
            className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Publish Now
          </button>
          <button
            type="button"
            className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white font-semibold py-2.5 rounded-xl transition-colors"
          >
            Save as Draft
          </button>
        </div>
      </aside>
    </>
  );
};

export default PublishPanel;
