import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  return createPortal(
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-amber-500/30 bg-stone-900 shadow-2xl sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-stone-700 bg-stone-950/90 text-lg font-bold text-stone-200 transition hover:border-amber-400 hover:bg-amber-500 hover:text-stone-950 sm:right-4 sm:top-4"
          aria-label="Закрыть"
        >
          ✕
        </button>

        <div className="flex min-h-0 flex-1 items-center justify-center bg-stone-950 p-2 sm:p-4">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[62vh] w-auto max-w-full rounded-xl object-contain sm:max-h-[68vh]"
          />
        </div>

        <div className="shrink-0 border-t border-stone-800 bg-stone-900 px-4 py-4 sm:px-6 sm:py-5">
          <h3 className="pr-10 text-base font-bold text-white sm:text-lg">
            {item.title}
          </h3>
          {(item.description || item.text) && (
            <p className="mt-1.5 text-xs leading-relaxed text-stone-300 sm:text-sm">
              {item.description || item.text}
            </p>
          )}
          {item.detail && (
            <p className="mt-2.5 rounded-xl bg-stone-950/70 p-3 text-xs leading-relaxed text-stone-400">
              {item.detail}
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
