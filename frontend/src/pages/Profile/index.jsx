import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiFileText, FiBookmark } from "react-icons/fi";
import ProfileHeader from "@/components/profile/ProfileHeader";
import ProfileStats from "@/components/profile/ProfileStats";
import ProfileTabs from "@/components/profile/ProfileTabs";
import ProfilePostList from "@/components/profile/ProfilePostList";
import AboutCard from "@/components/profile/AboutCard";
import EditProfileModal from "@/components/profile/EditProfileModal";
import EmptyState from "@/components/ui/EmptyState";
import Skeleton from "@/components/ui/Skeleton";
import { useUserStore } from "@/store/userStore";
import { useAuthStore } from "@/store/authStore";

// ── Loading skeleton ────────────────────────────────────────────────────────
const ProfileSkeleton = () => (
  <div aria-hidden="true" className="max-w-2xl mx-auto space-y-6">
    <div className="flex items-center gap-4">
      <Skeleton.Avatar size="xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-5 w-40 rounded" />
        <Skeleton className="h-4 w-28 rounded" />
      </div>
    </div>
    <Skeleton.Text lines={3} />
    <div className="flex gap-6">
      {[...Array(4)].map((_, i) => (
        <Skeleton key={i} className="h-10 w-20 rounded-xl" />
      ))}
    </div>
  </div>
);

const Profile = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Posts");
  const [editOpen, setEditOpen] = useState(false);

  const { user, userPosts, loading, error, fetchProfile } = useUserStore();
  const authUser = useAuthStore((s) => s.user);
  const isOwner = !!(authUser && authUser.username === username);

  useEffect(() => {
    fetchProfile(username);
  }, [username, fetchProfile]);

  if (loading) return <ProfileSkeleton />;

  if (error || !user) {
    return (
      <div className="max-w-2xl mx-auto">
        <EmptyState
          icon={FiFileText}
          title="User not found"
          description="This profile doesn't exist or may have been removed."
          action={{ label: "Go to Home", onClick: () => navigate("/") }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <ProfileHeader user={user} isOwner={isOwner} onEditClick={() => setEditOpen(true)} />

      <ProfileStats followers={user.followers} following={user.following} totalPosts={user.totalPosts} totalReads={user.totalReads} />

      <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "Posts" && <ProfilePostList posts={userPosts} />}

      {activeTab === "About" && <AboutCard user={user} />}

      {activeTab === "Bookmarks" && (
        <EmptyState icon={FiBookmark} title="No bookmarks yet" description="Posts saved by this user will appear here." />
      )}

      {editOpen && <EditProfileModal user={user} onClose={() => setEditOpen(false)} />}
    </div>
  );
};

export default Profile;
