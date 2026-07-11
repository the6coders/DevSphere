import { FiUsers, FiEye, FiFileText } from "react-icons/fi";

const fmt = (n) => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "k";
  return String(n);
};

const StatItem = ({ icon: Icon, label, value }) => (
  <div className="flex flex-col items-center gap-1 py-1">
    <span className="text-xl font-extrabold text-white tracking-tight">{fmt(value)}</span>
    <span className="flex items-center gap-1 text-xs text-zinc-500">
      {Icon && <Icon className="text-zinc-600" aria-hidden="true" />}
      {label}
    </span>
  </div>
);

const Separator = () => (
  <div className="w-px h-10 bg-zinc-800 self-center" aria-hidden="true" />
);

/**
 * ProfileStats — Followers, Following, Posts, Total Reads in a horizontal row.
 *
 * Props:
 *   followers:  number
 *   following:  number
 *   totalPosts: number
 *   totalReads: number
 */
const ProfileStats = ({ followers, following, totalPosts, totalReads }) => (
  <div className="grid grid-cols-4 border border-zinc-800 rounded-xl bg-zinc-900/30 px-2 py-4 mb-6">
    <StatItem icon={FiUsers} label="Followers" value={followers} />
    <Separator />
    <StatItem label="Following" value={following} />
    <Separator />
    <StatItem icon={FiFileText} label="Posts" value={totalPosts} />
    <Separator />
    <StatItem icon={FiEye} label="Reads" value={totalReads} />
  </div>
);

export default ProfileStats;
