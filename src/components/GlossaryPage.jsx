import { useState } from "react";
import { glossaryData } from "../data/garniData";

const categories = [
  "Все",
  "Архитектура",
  "Реставрация",
  "История",
  "Материал",
  "Инженерия",
];

export default function GlossaryPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [openTerm, setOpenTerm] = useState("Анастилоз");

  const filteredTerms = glossaryData.filter((item) => {
    const matchesCategory =
      selectedCategory === "Все" || item.category === selectedCategory;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.term.toLowerCase().includes(query) ||
      item.definition.toLowerCase().includes(query) ||
      item.example.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="space-y-8 animate-fade-up">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-stone-700/70 bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950/25 p-6 shadow-[0_24px_80px_rgba(0,0,0,.22)] sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl animate-pulse-slow" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full border border-amber-400/10" />
        <div className="relative z-10">
        <span className="inline-flex items-center rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">
          Архив терминов
        </span>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Словарик терминов
            </h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-stone-300">
              Ключевые понятия для защиты проекта. Нажми на карточку, чтобы
              посмотреть пример употребления термина в рассказе о Гарни.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Найти термин..."
              className="w-full rounded-xl border border-stone-700/90 bg-stone-950/70 px-4 py-3 pr-9 text-sm text-white shadow-inner shadow-black/10 placeholder-stone-500 outline-none transition focus:border-amber-400/80 focus:bg-stone-950"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Очистить поиск"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-stone-400 transition hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition duration-200 ${
                  active
                    ? "bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20"
                    : "border border-stone-700 bg-stone-800/70 text-stone-300 hover:border-amber-400/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        </div>
      </div>

      {filteredTerms.length === 0 ? (
        <div className="rounded-2xl border border-stone-800 bg-stone-900/70 p-8 text-center animate-fade-up">
          <p className="text-stone-300">
            По запросу ничего не найдено. Попробуй изменить слово или выбрать
            другую категорию.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("Все");
            }}
            className="mt-4 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-stone-950 transition hover:bg-amber-400"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredTerms.map((item, idx) => {
            const isOpen = openTerm === item.term;

            return (
              <article
                key={item.term}
                onClick={() => setOpenTerm(isOpen ? "" : item.term)}
                style={{ animationDelay: `${idx * 75}ms` }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-6 transition-all duration-300 animate-fade-up ${
                  isOpen
                    ? "border-amber-500/60 bg-gradient-to-br from-stone-900 to-amber-950/20 shadow-[0_18px_50px_rgba(245,158,11,.08)] -translate-y-0.5"
                    : "border-stone-800/90 bg-stone-900/65 shadow-[0_12px_35px_rgba(0,0,0,.12)] hover:-translate-y-1 hover:border-amber-500/40 hover:bg-stone-900"
                }`}
              >
                <span className="pointer-events-none absolute -right-5 -top-8 text-8xl font-black text-white/[0.025]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="relative flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold tracking-tight text-amber-400 transition-colors group-hover:text-amber-300">
                    {item.term}
                  </h3>
                  <span className="shrink-0 rounded-full border border-stone-700/80 bg-stone-950/50 px-2.5 py-1 text-[11px] font-medium text-stone-300">
                    {item.category}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                  {item.definition}
                </p>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "mt-4 grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-3.5 text-xs leading-relaxed text-amber-100/90">
                      <span className="font-semibold text-amber-300">
                        В контексте Гарни:{" "}
                      </span>
                      {item.example}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-stone-400">
                  <span>
                    {isOpen ? "Скрыть пример" : "Нажми, чтобы увидеть пример"}
                  </span>
                  <span
                    className={`inline-block text-amber-400 transition-transform duration-300 ${
                      isOpen ? "rotate-90" : "group-hover:translate-x-1"
                    }`}
                  >
                    →
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
