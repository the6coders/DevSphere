import { useRef, useEffect } from "react";

/**
 * TitleInput — Auto-resizing large heading input for the article title.
 *
 * Props:
 *   value:    string
 *   onChange: (value: string) => void
 */
const TitleInput = ({ value, onChange }) => {
  const ref = useRef(null);

  // Auto-resize on mount and whenever value changes externally
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [value]);

  const handleChange = (e) => {
    const el = e.target;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
    onChange(e.target.value);
  };

  return (
    <textarea
      ref={ref}
      value={value}
      onChange={handleChange}
      placeholder="Untitled"
      rows={1}
      spellCheck
      className="w-full bg-transparent text-[2.4rem] font-extrabold text-white placeholder:text-zinc-700 resize-none outline-none leading-tight mb-2 overflow-hidden"
      aria-label="Article title"
    />
  );
};

export default TitleInput;
