import { useState, useEffect } from "react";
import MainLayout from "@/layouts/MainLayout";
import TagHeader from "@/components/tags/TagHeader";
import TagGrid from "@/components/tags/TagGrid";
import TrendingTags from "@/components/tags/TrendingTags";
import EmptyTags from "@/components/tags/EmptyTags";
import { useTagStore } from "@/store/tagStore";

const Tags = () => {
  const [search, setSearch] = useState("");
  const { tags, trendingTags, loading, error, fetchTags, fetchTrendingTags } = useTagStore();

  useEffect(() => {
    fetchTags();
    fetchTrendingTags();
  }, [fetchTags, fetchTrendingTags]);

  const term = search.trim().toLowerCase();
  const filtered = term
    ? tags.filter((t) => t.name.toLowerCase().includes(term) || (t.description ?? "").toLowerCase().includes(term))
    : tags;

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto">
        <TagHeader search={search} onSearch={setSearch} />

        {!term && trendingTags.length > 0 && <TrendingTags tags={trendingTags} />}

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-white">
            {term ? "Results" : "All Topics"}
            <span className="ml-2 text-zinc-500 font-normal">({filtered.length})</span>
          </h2>
        </div>

        {loading ? (
          <p className="text-zinc-500 text-sm text-center py-12">Loading topics…</p>
        ) : error ? (
          <p className="text-red-400 text-sm text-center py-12">Unable to load tags</p>
        ) : filtered.length > 0 ? (
          <TagGrid tags={filtered} />
        ) : (
          <EmptyTags query={search} />
        )}
      </div>
    </MainLayout>
  );
};

export default Tags;
