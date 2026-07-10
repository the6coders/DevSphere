/**
 * Modal — accessible overlay dialog.
 *
 * Props:
 *   open      — boolean controlling visibility
 *   onClose   — called when backdrop or × is clicked
 *   title     — dialog title (required for accessibility)
 *   size      — "sm" | "md" | "lg"
 *   children  — dialog body content
 *   footer    — optional footer content (action buttons)
 *
 * Usage:
 *   <Modal open={showModal} onClose={() => setShowModal(false)} title="Confirm">
 *     <p>Are you sure?</p>
 *   </Modal>
 */
import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";

const SIZES = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

const Modal = ({ open, onClose, title, size = "md", children, footer }) => {
  const dialogRef = useRef(null);

  // Trap focus inside modal when open
  useEffect(() => {
    if (!open) return;
    const el = dialogRef.current;
    if (el) el.focus();

    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  const sizeClass = SIZES[size] ?? SIZES.md;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="presentation"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        className={`
          relative z-10 w-full ${sizeClass}
          bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl
          focus:outline-none
          animate-[fadeIn_150ms_ease]
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
          <h2 id="modal-title" className="text-base font-semibold text-white">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Close dialog"
          >
            <FiX className="text-lg" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-zinc-800">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
