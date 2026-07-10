const SocialLoginButton = ({ icon: Icon, label, badge, iconClassName = "" }) => {
  return (
    <button
      type="button"
      className="relative w-full flex items-center justify-center gap-2 bg-zinc-800/50 hover:bg-zinc-700/50 border border-zinc-700 hover:border-zinc-500 text-white text-sm font-medium py-3 rounded-xl transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161c27]"
      aria-label={label}
    >
      <Icon className={`text-xl shrink-0 ${iconClassName}`} aria-hidden="true" />
      <span>{label}</span>
      {badge && (
        <span
          className="absolute right-3 -top-0.5 -translate-y-1/2 px-2 py-1 bg-zinc-900 text-blue-400 text-[10px] font-semibold rounded-full border border-blue-500/25 leading-none"
          aria-label={badge}
        >
          {badge}
        </span>
      )}
    </button>
  );
};

export default SocialLoginButton;
