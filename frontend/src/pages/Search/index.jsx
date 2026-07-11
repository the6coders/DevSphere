import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import SearchBar from "@/components/search/SearchBar";
import SearchFilters from "@/components/search/SearchFilters";
import SearchResults from "@/components/search/SearchResults";
import { useSearchStore } from "@/store/searchStore";

/* ── Component ──────────────────────────────────────────────────────────── */

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState("All");

  const query = searchParams.get("q") ?? "";
  const { posts: postResults, users: authorResults, tags: tagResults, search } =
    useSearchStore();

  // Persist query in URL; trigger search whenever it changes
  const handleQueryChange = (value) => {
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  useEffect(() => {
    search(query);
  }, [query, search]);

  const counts = {
    Posts:   postResults.length,
    Authors: authorResults.length,
    Tags:    tagResults.length,
  };

  return (
    <MainLayout noRightSidebar>
      <div className="max-w-3xl mx-auto py-6">

        {/* Page heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-white mb-1">Search</h1>
          <p className="text-sm text-zinc-500">
            Find posts, authors, and tags across DevSphere.
          </p>
        </div>

        {/* Search input */}
        <SearchBar query={query} onChange={handleQueryChange} />

        {/* Filter pills */}
        <SearchFilters filter={filter} onSelect={setFilter} counts={counts} />

        {/* Results */}
        <div className="mt-8">
          <SearchResults
            filter={filter}
            postResults={postResults}
            authorResults={authorResults}
            tagResults={tagResults}
            query={query}
          />
        </div>

      </div>
    </MainLayout>
  );
};

export default Search;
