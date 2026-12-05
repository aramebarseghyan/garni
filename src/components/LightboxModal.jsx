import { useEffect } from "react";

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-fade-up"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl border border-amber-500/30 bg-stone-900 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-stone-950/80 text-lg text-stone-200 transition hover:bg-amber-500 hover:text-stone-950"
          aria-label="Закрыть"
        >
          ✕
        </button>

        <img
          src={item.image}
          alt={item.title}
          className="max-h-[75vh] w-full object-contain bg-stone-950"
        />

        <div className="border-t border-stone-800 bg-stone-900/95 px-6 py-4">
          <h3 className="text-lg font-bold text-white">{item.title}</h3>
          {(item.description || item.text) && (
            <p className="mt-1 text-sm text-stone-300">
              {item.description || item.text}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
