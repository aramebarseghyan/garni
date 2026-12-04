import { useState } from "react";
import { timelineData } from "../data/garniData";

const eras = [
  "Все",
  "Античность",
  "Эллинизм",
  "Средневековье",
  "Испытания",
  "Открытие",
  "Возрождение",
];

export default function HistoryPage() {
  const [selectedEra, setSelectedEra] = useState("Все");
  const [activeIndex, setActiveIndex] = useState(1); // по умолчанию открыт 77 г. н.э.

  const visibleItems =
    selectedEra === "Все"
      ? timelineData
      : timelineData.filter((item) => item.era === selectedEra);

  return (
    <section className="space-y-8 animate-fade-up">
      <div className="relative overflow-hidden rounded-3xl border border-stone-800 bg-gradient-to-r from-stone-900 via-stone-900 to-amber-950/30 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-amber-500/15 blur-3xl animate-pulse-slow" />

        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          История храма Гарни
        </h2>
        <p className="mt-2 max-w-3xl text-stone-300">
          От древней крепости и святилища бога солнца Михра до разрушения
          землетрясением и бережного возрождения в XX веке. Нажми на любую
          карточку, чтобы открыть архивную справку.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {eras.map((era) => {
            const active = selectedEra === era;
            return (
              <button
                key={era}
                type="button"
                onClick={() => {
                  setSelectedEra(era);
                  setActiveIndex(0);
                }}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition duration-200 ${
                  active
                    ? "bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20"
                    : "border border-stone-700 bg-stone-800/70 text-stone-300 hover:border-amber-400/50 hover:text-white"
                }`}
              >
                {era}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visibleItems.map((item, idx) => {
          const isExpanded = activeIndex === idx;

          return (
            <article
              key={item.year}
              onClick={() => setActiveIndex(isExpanded ? -1 : idx)}
              style={{ animationDelay: `${idx * 80}ms` }}
              className={`group cursor-pointer rounded-2xl border p-6 transition-all duration-300 animate-fade-up ${
                isExpanded
                  ? "border-amber-500/60 bg-stone-900 shadow-lg shadow-amber-500/10 -translate-y-0.5"
                  : "border-stone-800 bg-stone-900/70 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-stone-900"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-lg bg-amber-500/15 px-3 py-1 text-sm font-semibold text-amber-300 transition group-hover:bg-amber-500/25">
                  {item.year}
                </span>
                <span className="rounded-md bg-stone-800 px-2.5 py-1 text-xs text-stone-400">
                  {item.era}
                </span>
              </div>

              <h3 className="mt-3.5 text-xl font-semibold text-white transition-colors group-hover:text-amber-200">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-stone-300">
                {item.text}
              </p>

              <div
                className={`grid transition-all duration-300 ease-out ${
                  isExpanded
                    ? "mt-4 grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-3.5 text-xs leading-relaxed text-amber-100/90">
                    <span className="font-semibold text-amber-300">
                      Историческая справка:{" "}
                    </span>
                    {item.detail}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-stone-400">
                <span>
                  {isExpanded
                    ? "Скрыть справку"
                    : "Нажми, чтобы раскрыть справку"}
                </span>
                <span
                  className={`inline-block text-amber-400 transition-transform duration-300 ${
                    isExpanded ? "rotate-90" : "group-hover:translate-x-1"
                  }`}
                >
                  →
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
