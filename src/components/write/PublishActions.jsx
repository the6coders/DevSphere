import { useState, forwardRef } from "react";
import { FiSend} from "react-icons/fi";

/**
 * PublishActions — Inline publishing panel at the bottom of the editor.
 * Contains SEO description, canonical URL, and Publish / Save Draft buttons.
 * Non-functional (no backend) — ready for future integration.
 *
 * Props:
 *   title: string   — current article title (for preview)
 *   tags:  string[] — selected tags (for preview)
 */
const PublishActions = forwardRef(({ title, tags = [], onPublish, onSaveDraft, submitting = false }, ref) => {
  const [metaDesc, setMetaDesc] = useState("");
  const [canonicalUrl, setCanonicalUrl] = useState("");

  return (
    <section
      ref={ref}
      aria-labelledby="publish-heading"
      className="mt-10 border-t border-zinc-800 pt-8 pb-16"
    >
      <h2
        id="publish-heading"
        className="text-base font-bold text-white mb-6"
      >
        Publishing Settings
      </h2>

      <div className="space-y-5 mb-8 max-w-lg">
        {/* Preview — title + tags */}
        {(title || tags.length > 0) && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-2">
            {title && (
              <p className="text-sm font-semibold text-white leading-snug line-clamp-2">
                {title}
              </p>
            )}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-zinc-400 bg-zinc-800 border border-zinc-700 px-2.5 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SEO description */}
        <div>
          <label
            htmlFor="publish-meta-desc"
            className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2"
          >
            SEO Description
          </label>
          <textarea
            id="publish-meta-desc"
            value={metaDesc}
            onChange={(e) => setMetaDesc(e.target.value)}
            placeholder="A short description for search engines and social previews…"
            rows={3}
            maxLength={160}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors"
          />
          <p className="text-right text-xs text-zinc-600 mt-1">
            {metaDesc.length}/160
          </p>
        </div>

        {/* Canonical URL */}
        <div>
          <label
            htmlFor="publish-canonical"
            className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2"
          >
            Canonical URL{" "}
            <span className="normal-case font-normal text-zinc-600">(optional)</span>
          </label>
          <input
            id="publish-canonical"
            type="url"
            value={canonicalUrl}
            onChange={(e) => setCanonicalUrl(e.target.value)}
            placeholder="https://yourblog.com/original-post"
            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors"
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3 flex-wrap">
        <button
          type="button"
          onClick={onPublish}
          disabled={submitting}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <FiSend className="text-sm" />
          {submitting ? "Publishing…" : "Publish Now"}
        </button>
        <button
          type="button"
          onClick={onSaveDraft}
          disabled={submitting}
          className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-60 disabled:cursor-not-allowed text-zinc-300 hover:text-white font-semibold px-6 py-2.5 rounded-xl transition-colors"
        >
          Save Draft
        </button>
      </div>
    </section>
  
  );
});

PublishActions.displayName = "PublishActions";

export default PublishActions;
