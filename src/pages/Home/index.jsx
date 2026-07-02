import MainLayout from "@/layouts/MainLayout";
import PostCard from "@/components/feed/PostCard";
import { posts } from "@/mock/posts";

const feedTabs = ["Personalized", "Featured", "Latest"];

const Home = () => {
  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">

        {/* Feed tabs */}
        <div className="flex items-center gap-1 border-b border-zinc-800 mb-2">
          {feedTabs.map((tab, i) => (
            <button
              key={tab}
              type="button"
              className={`relative px-3 pb-3 text-sm font-medium transition-colors
                ${i === 0
                  ? "text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-blue-500"
                  : "text-zinc-500 hover:text-zinc-300"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Post list */}
        <div>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

      </div>
    </MainLayout>
  );
};

export default Home;