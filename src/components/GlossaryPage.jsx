import { useState } from "react";
import { glossaryData } from "../data/garniData";

export default function GlossaryPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Все");

  const categories = [
    "Все",
    ...Array.from(new Set(glossaryData.map((item) => item.category))),
  ];

  const filtered = glossaryData.filter((item) => {
    const matchesCat =
      activeCategory === "Все" || item.category === activeCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.definition.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <section className="space-y-8 animate-fade-up">
      <div className="glass-card rounded-3xl p-6 sm:p-8">
        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
          Словарь терминов
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          Архитектурный и исторический глоссарий
        </h1>
        <p className="mt-2 text-stone-300">
          Ключевые понятия для понимания античной архитектуры и реставрации
          храма Гарни.
        </p>

        {/* Поиск и фильтры */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск термина (например: анастилоз, целла)..."
            className="w-full rounded-xl border border-stone-700 bg-stone-950 px-4 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-400 focus:outline-none md:max-w-sm"
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? "bg-amber-500 text-stone-950"
                    : "border border-stone-800 bg-stone-900 text-stone-300 hover:border-amber-400/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-10 text-center text-stone-400">
          По запросу «{search}» терминов не найдено.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <div
              key={item.term}
              className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6 transition hover:border-amber-500/40"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-amber-300">
                  {item.term}
                </h2>
                <span className="rounded-lg border border-stone-700 bg-stone-950 px-2.5 py-1 text-xs text-stone-300">
                  {item.category}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-stone-200">
                {item.definition}
              </p>
              <div className="mt-4 rounded-xl border border-stone-800 bg-stone-950/70 p-3.5 text-xs leading-relaxed text-stone-400">
                <span className="font-semibold text-amber-400">В Гарни: </span>
                {item.example}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
