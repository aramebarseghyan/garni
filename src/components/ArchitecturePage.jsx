import { useRef, useState } from "react";
import { architectureData } from "../data/garniData";
import LightboxModal from "./LightboxModal";

export default function ArchitecturePage() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const sliderBoxRef = useRef(null);

  const updatePositionFromClientX = (clientX) => {
    const box = sliderBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, rawPercent));
    setSliderPos(clamped);
  };

  const handlePointerDown = (e) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleCardClick = (e, place) => {
    e.currentTarget.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    setSelectedItem(place);
  };

  return (
    <div className="space-y-10 sm:space-y-12 animate-fade-up">
      {/* Zagolovok */}
      <section className="glass-card rounded-2xl p-5 sm:rounded-3xl sm:p-10">
        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
          Ellinizm i bazal't
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-4xl">
          Arkhitektura i ansambl' Garni
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-300 sm:text-base">
          {architectureData.intro}
        </p>

        {/* Tochnye razmery khrama */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3">
          {architectureData.dimensions.map((dim) => (
            <div
              key={dim.name}
              className="rounded-2xl border border-stone-800 bg-stone-950/70 px-4 py-3.5"
            >
              <p className="text-xs text-stone-400">{dim.name}</p>
              <p className="mt-1 text-sm font-bold text-amber-300 sm:text-base">
                {dim.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interaktivnoye sravneniye s peretagivaniyem shtorki */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Interaktivnoye sravneniye · Tyanite shtorku po tsentru
          </p>
          <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            Vozrozhdeniye iz ruin (1910 vs 1975)
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-stone-900 shadow-2xl sm:rounded-3xl">
          <div
            ref={sliderBoxRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ touchAction: "none" }}
            className="relative h-80 w-full cursor-ew-resize select-none sm:h-[460px] lg:h-[540px]"
          >
            {/* Foto POSLE */}
            <img
              src={architectureData.comparison.afterImage}
              alt={architectureData.comparison.afterLabel}
              draggable={false}
              className="h-full w-full object-cover object-center"
            />

            {/* Foto DO s obrezkoy po shtorke */}
            <div
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              className="absolute inset-0"
            >
              <img
                src={architectureData.comparison.beforeImage}
                alt={architectureData.comparison.beforeLabel}
                draggable={false}
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Vertikal'naya shtorka i ruchka po tsentru */}
            <div
              style={{ left: `${sliderPos}%` }}
              className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.9)]"
            >
              <div
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-amber-200 bg-stone-950/95 text-sm font-black text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.65)] transition-transform duration-150 sm:h-12 sm:w-12 ${
                  isDragging
                    ? "scale-115 bg-amber-500 text-stone-950"
                    : "hover:scale-110"
                }`}
              >
                ⇆
              </div>
            </div>

            {/* Podpisi uglov */}
            <span className="pointer-events-none absolute left-3 top-3 z-10 max-w-[44%] truncate rounded-lg bg-stone-950/90 px-2.5 py-1 text-[10px] font-semibold text-stone-200 backdrop-blur-md sm:left-4 sm:top-4 sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs">
              {architectureData.comparison.beforeLabel}
            </span>
            <span className="pointer-events-none absolute right-3 top-3 z-10 max-w-[44%] truncate rounded-lg bg-amber-500/95 px-2.5 py-1 text-[10px] font-bold text-stone-950 sm:right-4 sm:top-4 sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs">
              {architectureData.comparison.afterLabel}
            </span>
          </div>

          <div className="border-t border-stone-800 bg-stone-950 px-4 py-3.5 sm:px-6 sm:py-4">
            <input
              type="range"
              min="0"
              max="100"
              step="0.5"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Sravneniye izobrazheniy"
              className="h-2 w-full cursor-ew-resize accent-amber-400"
            />
          </div>
        </div>
      </section>

      {/* Arkhitekturnyye osobennosti */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
        {architectureData.features.map((feat) => (
          <div
            key={feat.title}
            className="rounded-2xl border border-stone-800 bg-stone-900/70 p-5 transition hover:border-amber-500/40 sm:p-6"
          >
            <h3 className="text-base font-bold text-amber-300 sm:text-lg">
              {feat.title}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-stone-200 sm:text-sm">
              {feat.text}
            </p>
            <p className="mt-3 border-t border-stone-800 pt-3 text-xs leading-relaxed text-stone-400">
              {feat.detail}
            </p>
          </div>
        ))}
      </section>

      {/* Pamyatniki ryadom */}
      <section className="space-y-5 sm:space-y-6">
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          Drugiye sokrovishcha kompleksa i ushchel'ya
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {architectureData.nearby.map((place) => (
            <div
              key={place.title}
              onClick={(e) => handleCardClick(e, place)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/80 transition hover:border-amber-400/50 sm:rounded-3xl"
            >
              <div className="h-52 overflow-hidden sm:h-60">
                <img
                  src={place.image}
                  alt={place.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold text-white transition group-hover:text-amber-300 sm:text-xl">
                  {place.title}
                </h3>
                <p className="mt-2 text-xs text-stone-300 sm:text-sm">
                  {place.text}
                </p>
                <p className="mt-3 rounded-xl bg-stone-950/70 p-3.5 text-xs leading-relaxed text-stone-400">
                  {place.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <LightboxModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
