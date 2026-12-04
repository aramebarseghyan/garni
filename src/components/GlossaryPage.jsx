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
      <div className="relative overflow-hidden rounded-3xl border border-stone-800 bg-gradient-to-r from-stone-900 via-stone-900 to-amber-950/30 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-amber-500/15 blur-3xl animate-pulse-slow" />

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Словарик терминов
            </h2>
            <p className="mt-2 max-w-2xl text-stone-300">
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
              className="w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-2.5 pr-9 text-sm text-white placeholder-stone-500 outline-none transition focus:border-amber-400"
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
                className={`group cursor-pointer rounded-2xl border p-6 transition-all duration-300 animate-fade-up ${
                  isOpen
                    ? "border-amber-500/60 bg-stone-900 shadow-lg shadow-amber-500/10 -translate-y-0.5"
                    : "border-stone-800 bg-stone-900/70 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-stone-900"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-amber-400 transition-colors group-hover:text-amber-300">
                    {item.term}
                  </h3>
                  <span className="rounded-md bg-stone-800 px-2.5 py-1 text-xs text-stone-300">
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
