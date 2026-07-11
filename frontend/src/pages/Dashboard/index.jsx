import { useState, useEffect } from "react";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardStats from "@/components/dashboard/DashboardStats";
import RecentPosts from "@/components/dashboard/RecentPosts";
import DraftList from "@/components/dashboard/DraftList";
import BookmarkList from "@/components/dashboard/BookmarkList";
import ReadingHistory from "@/components/dashboard/ReadingHistory";
import SettingsCard from "@/components/dashboard/SettingsCard";
import ProfileEditor from "@/components/dashboard/ProfileEditor";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { useDashboardStore } from "@/store/dashboardStore";

// ─── Section metadata (lengths computed from store at render time) ────────────

const buildSections = (posts, drafts, bookmarks) => ({
  overview:  { title: "Overview",         subtitle: "Welcome back, John" },
  posts:     { title: "My Posts",         subtitle: `${posts.length} published articles`,    action: { label: "Write New Post", to: "/write" } },
  drafts:    { title: "Drafts",           subtitle: `${drafts.length} unfinished articles`,  action: { label: "New Draft",      to: "/write" } },
  bookmarks: { title: "Bookmarks",        subtitle: `${bookmarks.length} saved articles` },
  history:   { title: "Reading History",  subtitle: "Articles you've recently read" },
  settings:  { title: "Settings",        subtitle: "Manage your profile and account" },
});

// ─── Dashboard page ───────────────────────────────────────────────────────────

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    stats, posts, drafts, bookmarks, readingHistory, profile,
    loading, error, fetchDashboard,
  } = useDashboardStore();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading && !stats) {
    return (
      <div className="min-h-screen bg-[#0d1117] flex items-center justify-center">
        <LoadingSpinner size="lg" label="Loading dashboard…" />
      </div>
    );
  }

  if (error && !stats) {
    return (
      <div className="min-h-screen bg-[#0d1117] flex items-center justify-center">
        <p className="text-zinc-500 text-sm">{error}</p>
      </div>
    );
  }

  const SECTIONS = buildSections(posts, drafts, bookmarks);
  const meta = SECTIONS[activeSection] ?? SECTIONS.overview;

  const Overview = () => (
    <div className="space-y-8">
      {stats && <DashboardStats stats={stats} />}
      <div>
        <h2 className="text-base font-semibold text-white mb-4">Recent Posts</h2>
        <RecentPosts posts={posts} limit={3} />
      </div>
      <div>
        <h2 className="text-base font-semibold text-white mb-4">Recent Drafts</h2>
        <DraftList drafts={drafts.slice(0, 3)} />
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "overview":   return <Overview />;
      case "posts":      return <RecentPosts posts={posts} />;
      case "drafts":     return <DraftList drafts={drafts} />;
      case "bookmarks":  return <BookmarkList bookmarks={bookmarks} />;
      case "history":    return <ReadingHistory items={readingHistory} />;
      case "settings":
        return (
          <SettingsCard
            title="Public Profile"
            description="This information will be displayed publicly on your profile page."
          >
            <ProfileEditor initialProfile={profile} />
          </SettingsCard>
        );
      default: return null;
    }
  };

  return (
    <DashboardLayout
      activeSection={activeSection}
      onSectionSelect={setActiveSection}
      sidebarOpen={sidebarOpen}
      onSidebarClose={() => setSidebarOpen(false)}
      user={profile ?? { name: "", username: "", initials: "?", avatarGradient: "from-zinc-700 to-zinc-600" }}
    >
      <DashboardHeader
        title={meta.title}
        subtitle={meta.subtitle}
        action={meta.action}
        onMenuClick={() => setSidebarOpen(true)}
      />

      {renderSection()}
    </DashboardLayout>
  );
};

export default Dashboard;

