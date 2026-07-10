import ProfilePostCard from "./ProfilePostCard";

/**
 * ProfilePostList — Renders the author's posts using ProfilePostCard.
 *
 * Props:
 *   posts: Post[]
 */
const ProfilePostList = ({ posts = [] }) => {
  if (!posts.length) {
    return (
      <div className="py-16 text-center">
        <p className="text-zinc-600 text-sm">No posts published yet.</p>
      </div>
    );
  }

  return (
    <div role="feed" aria-label="Author's posts">
      {posts.map((post) => (
        <ProfilePostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default ProfilePostList;
