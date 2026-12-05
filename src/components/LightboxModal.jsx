import { useEffect } from "react";

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/90 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-amber-500/30 bg-stone-900 shadow-2xl sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-stone-950/90 text-base text-stone-200 transition hover:bg-amber-500 hover:text-stone-950 sm:right-4 sm:top-4 sm:h-10 sm:w-10 sm:text-lg"
          aria-label="Закрыть"
        >
          ✕
        </button>

        <div className="flex max-h-[68vh] w-full items-center justify-center bg-stone-950">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[68vh] w-full object-contain object-center"
          />
        </div>

        <div className="border-t border-stone-800 bg-stone-900/95 px-4 py-4 sm:px-6 sm:py-5">
          <h3 className="text-base font-bold text-white sm:text-lg">
            {item.title}
          </h3>
          {(item.description || item.text) && (
            <p className="mt-1.5 text-xs leading-relaxed text-stone-300 sm:text-sm">
              {item.description || item.text}
            </p>
          )}
          {item.detail && (
            <p className="mt-2 rounded-xl bg-stone-950/70 p-3 text-xs leading-relaxed text-stone-400">
              {item.detail}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
