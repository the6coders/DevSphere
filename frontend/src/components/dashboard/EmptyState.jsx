const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      {Icon && (
        <div className="w-14 h-14 rounded-2xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center mb-5">
          <Icon className="text-2xl text-zinc-500" aria-hidden="true" />
        </div>
      )}
      <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
      <p className="text-zinc-500 text-sm max-w-xs leading-relaxed">{description}</p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="mt-6 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1117]"
        >
          {action.label}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
