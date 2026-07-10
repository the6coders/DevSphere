const Divider = ({ label = "or" }) => {
  return (
    <div className="flex items-center gap-3" role="separator" aria-label={label}>
      <div className="flex-1 h-px bg-zinc-700/70" />
      <span className="text-zinc-500 text-xs font-medium uppercase tracking-widest select-none">
        {label}
      </span>
      <div className="flex-1 h-px bg-zinc-700/70" />
    </div>
  );
};

export default Divider;
