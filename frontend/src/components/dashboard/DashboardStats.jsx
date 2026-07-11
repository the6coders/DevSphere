import { FiFileText, FiEdit3, FiUsers, FiEye } from "react-icons/fi";
import StatsCard from "./StatsCard";

const formatValue = (n) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
};

const DashboardStats = ({ stats }) => {
  const { totalPosts, drafts, followers, totalReads } = stats;

  const cards = [
    {
      icon: FiFileText,
      label: "Total Posts",
      value: formatValue(totalPosts),
      sublabel: "Published articles",
      iconBg: "bg-blue-600/20",
      iconColor: "text-blue-400",
    },
    {
      icon: FiEdit3,
      label: "Drafts",
      value: formatValue(drafts),
      sublabel: "Work in progress",
      iconBg: "bg-amber-600/20",
      iconColor: "text-amber-400",
    },
    {
      icon: FiUsers,
      label: "Followers",
      value: formatValue(followers),
      sublabel: "People following you",
      iconBg: "bg-violet-600/20",
      iconColor: "text-violet-400",
    },
    {
      icon: FiEye,
      label: "Total Reads",
      value: formatValue(totalReads),
      sublabel: "Across all articles",
      iconBg: "bg-emerald-600/20",
      iconColor: "text-emerald-400",
    },
  ];

  return (
    <div
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      role="region"
      aria-label="Dashboard statistics"
    >
      {cards.map((card) => (
        <StatsCard key={card.label} {...card} />
      ))}
    </div>
  );
};

export default DashboardStats;
