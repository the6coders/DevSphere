const StatsCard = ({ icon: Icon, label, value, sublabel, iconBg = "bg-blue-600/20", iconColor = "text-blue-400" }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-2xl p-5 transition-colors duration-150">
      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center mb-4`}>
        <Icon className={`text-xl ${iconColor}`} aria-hidden="true" />
      </div>
      <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
      <p className="text-zinc-400 text-sm mt-1 font-medium">{label}</p>
      {sublabel && (
        <p className="text-zinc-600 text-xs mt-0.5">{sublabel}</p>
      )}
    </div>
  );
};

export default StatsCard;
