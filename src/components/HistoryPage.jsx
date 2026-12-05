import { useState } from "react";
import { timelineData } from "../data/garniData";

export default function HistoryPage() {
  const [expandedIndex, setExpandedIndex] = useState(1);

  return (
    <section className="space-y-10 animate-fade-up">
      <div className="glass-card rounded-3xl p-6 sm:p-10">
        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
          Сквозь тысячелетия
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          История крепости и храма Гарни
        </h1>
        <p className="mt-3 max-w-3xl text-stone-300">
          От античной царской цитадели до разрушительного землетрясения 1679
          года и триумфального научного восстановления в XX веке. Нажмите на
          любую эпоху, чтобы открыть исторические подробности.
        </p>
      </div>

      <div className="relative space-y-6 border-l-2 border-amber-500/30 pl-6 sm:ml-4 sm:pl-8">
        {timelineData.map((item, idx) => {
          const isOpen = expandedIndex === idx;

          return (
            <div
              key={item.year}
              onClick={() => setExpandedIndex(isOpen ? -1 : idx)}
              className={`relative cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${
                isOpen
                  ? "border-amber-400/50 bg-stone-900 shadow-xl shadow-amber-500/5"
                  : "border-stone-800 bg-stone-900/50 hover:border-stone-700"
              }`}
            >
              {/* Золотая точка на линии времени */}
              <span
                className={`absolute -left-[33px] sm:-left-[41px] top-7 h-4 w-4 rounded-full border-4 border-stone-950 transition ${
                  isOpen ? "bg-amber-400 scale-125" : "bg-stone-600"
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-amber-500/20 px-3 py-1 text-sm font-bold text-amber-300">
                    {item.year}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                    {item.era}
                  </span>
                </div>
                <span className="text-xs font-medium text-amber-400">
                  {isOpen ? "Свернуть ▲" : "Подробнее ▼"}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-bold text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">
                {item.text}
              </p>

              {isOpen && (
                <div className="mt-4 rounded-xl border border-amber-500/20 bg-stone-950/70 p-4 text-sm leading-relaxed text-amber-100/90 animate-fade-up">
                  <span className="font-semibold text-amber-400">
                    Историческая справка:{" "}
                  </span>
                  {item.detail}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
