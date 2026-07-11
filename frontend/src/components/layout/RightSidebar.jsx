import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FiHash, FiTrendingUp, FiUsers, FiBook } from "react-icons/fi";
import { useTagStore } from "@/store/tagStore";

const trendingTags = [
  { id: 1, name: "React", slug: "react", count: "12.4k articles" },
  { id: 2, name: "JavaScript", slug: "javascript", count: "24.1k articles" },
  { id: 3, name: "Node.js", slug: "nodejs", count: "8.9k articles" },
  { id: 4, name: "TypeScript", slug: "typescript", count: "9.6k articles" },
  { id: 5, name: "CSS", slug: "css", count: "7.2k articles" },
];

const featuredAuthors = [
  { id: 1, name: "John Doe", handle: "johndoe", initials: "JD", color: "bg-purple-600" },
  { id: 2, name: "Jane Smith", handle: "janesmith", initials: "JS", color: "bg-emerald-600" },
  { id: 3, name: "Alex Chen", handle: "alexchen", initials: "AC", color: "bg-orange-500" },
];

const popularPublications = [
  { id: 1, name: "The React Dev", handle: "reactdev", initials: "RD", color: "bg-blue-600" },
  { id: 2, name: "JS Weekly", handle: "jsweekly", initials: "JW", color: "bg-yellow-600" },
  { id: 3, name: "DevBlog Pro", handle: "devblog", initials: "DB", color: "bg-pink-600" },
];

const SectionHeader = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-2 mb-3">
    <Icon className="text-zinc-500 text-sm" />
    <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">{title}</h2>
  </div>
);

const PersonRow = ({ name, handle, initials, color }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2.5 min-w-0">
      <div className={`w-8 h-8 rounded-full ${color} flex items-center justify-center shrink-0`}>
        <span className="text-white text-xs font-bold">{initials}</span>
      </div>
      <div className="min-w-0">
        <p className="text-sm text-white font-medium leading-tight truncate">{name}</p>
        <p className="text-xs text-zinc-500">@{handle}</p>
      </div>
    </div>
    <button className="text-xs text-blue-500 hover:text-blue-300 font-semibold transition-colors shrink-0 ml-2" type="button">
      Follow
    </button>
  </div>
);

const RightSidebar = () => {
  const { trendingTags: backendTrending, fetchTrendingTags } = useTagStore();

  useEffect(() => {
    fetchTrendingTags();
  }, [fetchTrendingTags]);

  // Fall back to hardcoded while loading
  const trendingTagsList =
    backendTrending.length > 0
      ? backendTrending.map((t) => ({
          id: t._id ?? t.id ?? t.slug,
          name: t.name,
          slug: t.slug,
          count: `${(t.postsCount ?? t.postCount ?? 0).toLocaleString()} articles`,
        }))
      : trendingTags;

  return (
    <aside className="sticky top-16 h-[calc(100vh-64px)] flex flex-col gap-5 overflow-y-auto border-l border-zinc-800 bg-[#0d1117] px-5 py-6">
      {/* Trending Tags */}
      <section aria-labelledby="trending-tags-heading">
        <SectionHeader icon={FiTrendingUp} title="Trending Tags" />
        <div className="space-y-0.5">
          {trendingTagsList.map((tag) => (
            <NavLink
              key={tag.id}
              to={`/tags/${tag.slug}`}
              className="flex items-center justify-between px-2 py-2 rounded-lg hover:bg-zinc-800/60 transition-colors group"
            >
              <span className="flex items-center gap-1.5 text-sm text-zinc-300 group-hover:text-white transition-colors">
                <FiHash className="text-zinc-600 text-xs shrink-0" />
                {tag.name}
              </span>
              <span className="text-xs text-zinc-600 shrink-0 ml-2">{tag.count}</span>
            </NavLink>
          ))}
        </div>
      </section>

      <hr className="border-zinc-800" />

      {/* Featured Authors */}
      <section aria-labelledby="featured-authors-heading">
        <SectionHeader icon={FiUsers} title="Featured Authors" />
        <div className="space-y-3.5">
          {featuredAuthors.map((author) => (
            <PersonRow key={author.id} {...author} />
          ))}
        </div>
      </section>

      <hr className="border-zinc-800" />

      {/* Popular Publications */}
      <section aria-labelledby="popular-publications-heading">
        <SectionHeader icon={FiBook} title="Popular Publications" />
        <div className="space-y-3.5">
          {popularPublications.map((pub) => (
            <PersonRow key={pub.id} {...pub} />
          ))}
        </div>
      </section>
    </aside>
  );
};

export default RightSidebar;
