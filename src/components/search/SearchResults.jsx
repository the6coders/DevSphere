import { Link } from "react-router-dom";
import { FiHash } from "react-icons/fi";
import SearchResultCard from "./SearchResultCard";
import EmptySearchState from "./EmptySearchState";

const AVATAR_COLORS = [
  "bg-blue-600", "bg-purple-600", "bg-emerald-600", "bg-orange-500",
  "bg-pink-600", "bg-teal-600", "bg-yellow-600", "bg-rose-600",
];

const getInitials = (name) =>
  name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

const getAvatarColor = (name) => {
  const sum = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
};

const fmt = (n) => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "k";
  return String(n);
};

/* ─── Section heading ──────────────────────────────────────────────────── */
const SectionHeader = ({ children }) => (
  <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3 mt-8 first:mt-0">
    {children}
  </h2>
);

/* ─── Author row ───────────────────────────────────────────────────────── */
const AuthorResultRow = ({ author }) => {
  const { name, username, bio, followers, postCount } = author;
  const initials = getInitials(name);
  const avatarColor = getAvatarColor(name);

  return (
    <Link
      to={`/profile/${username}`}
      className="flex items-center gap-3 py-4 border-b border-zinc-800 hover:bg-zinc-900/40 -mx-4 px-4 rounded-xl transition-colors group"
    >
      {/* Avatar */}
      <div
        className={`w-10 h-10 rounded-full ${avatarColor} flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <span className="text-white text-sm font-bold leading-none">{initials}</span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors truncate">
          {name}
        </p>
        <p className="text-xs text-zinc-500">@{username}</p>
        {bio && (
          <p className="text-xs text-zinc-600 mt-0.5 line-clamp-1">{bio}</p>
        )}
      </div>

      {/* Stats */}
      <div className="text-xs text-zinc-600 shrink-0 text-right leading-relaxed">
        <p>{fmt(followers)} followers</p>
        <p>{postCount} post{postCount !== 1 ? "s" : ""}</p>
      </div>
    </Link>
  );
};

/* ─── Tag row ──────────────────────────────────────────────────────────── */
const TagResultRow = ({ tag, postCount }) => (
  <Link
    to={`/tags`}
    className="flex items-center justify-between py-3.5 border-b border-zinc-800 hover:bg-zinc-900/40 -mx-4 px-4 rounded-xl transition-colors group"
  >
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
        <FiHash className="text-zinc-400 text-sm" aria-hidden="true" />
      </div>
      <div>
        <p className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">
          #{tag}
        </p>
        <p className="text-xs text-zinc-600">
          {postCount} post{postCount !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
    <span className="text-zinc-700 text-sm" aria-hidden="true">→</span>
  </Link>
);

/* ─── Main component ───────────────────────────────────────────────────── */
/**
 * SearchResults — Renders the correct set of results based on filter type.
 * In "All" mode, groups results into Posts / Authors / Tags sections.
 *
 * Props:
 *   filter:        "All" | "Posts" | "Authors" | "Tags"
 *   postResults:   Post[]
 *   authorResults: Author[]
 *   tagResults:    { tag: string, postCount: number }[]
 *   query:         string
 */
const SearchResults = ({ filter, postResults, authorResults, tagResults, query }) => {
  /* Specific filter views */
  if (filter === "Posts") {
    if (!postResults.length) return <EmptySearchState query={query} filter="Posts" />;
    return (
      <div>
        {postResults.map((post) => (
          <SearchResultCard key={post.id} post={post} />
        ))}
      </div>
    );
  }

  if (filter === "Authors") {
    if (!authorResults.length) return <EmptySearchState query={query} filter="Authors" />;
    return (
      <div>
        {authorResults.map((author) => (
          <AuthorResultRow key={author.username} author={author} />
        ))}
      </div>
    );
  }

  if (filter === "Tags") {
    if (!tagResults.length) return <EmptySearchState query={query} filter="Tags" />;
    return (
      <div>
        {tagResults.map(({ tag, postCount }) => (
          <TagResultRow key={tag} tag={tag} postCount={postCount} />
        ))}
      </div>
    );
  }

  /* "All" view — grouped sections, limited per category */
  const shownPosts   = postResults.slice(0, 5);
  const shownAuthors = authorResults.slice(0, 4);
  const shownTags    = tagResults.slice(0, 8);

  const hasAny = shownPosts.length || shownAuthors.length || shownTags.length;
  if (!hasAny) return <EmptySearchState query={query} filter="All" />;

  return (
    <div>
      {shownPosts.length > 0 && (
        <section aria-labelledby="results-posts">
          <SectionHeader id="results-posts">Posts</SectionHeader>
          {shownPosts.map((post) => (
            <SearchResultCard key={post.id} post={post} />
          ))}
        </section>
      )}

      {shownAuthors.length > 0 && (
        <section aria-labelledby="results-authors">
          <SectionHeader id="results-authors">Authors</SectionHeader>
          {shownAuthors.map((author) => (
            <AuthorResultRow key={author.username} author={author} />
          ))}
        </section>
      )}

      {shownTags.length > 0 && (
        <section aria-labelledby="results-tags">
          <SectionHeader id="results-tags">Tags</SectionHeader>
          {shownTags.map(({ tag, postCount }) => (
            <TagResultRow key={tag} tag={tag} postCount={postCount} />
          ))}
        </section>
      )}
    </div>
  );
};

export default SearchResults;
