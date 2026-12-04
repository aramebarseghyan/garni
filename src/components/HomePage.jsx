import { Link } from "react-router-dom";
import { homeData } from "../data/garniData";

export default function HomePage() {
  return (
    <section className="space-y-10">
      <div className="overflow-hidden rounded-3xl border border-stone-800 bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950/30">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300">
              Проектная работа по русскому языку
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {homeData.title}
            </h1>

            <p className="mt-3 text-lg font-medium text-amber-300/90">
              {homeData.subtitle}
            </p>

            <p className="mt-4 leading-relaxed text-stone-300">
              {homeData.intro}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/history"
                className="rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-400"
              >
                Изучить историю
              </Link>
              <Link
                to="/architecture"
                className="rounded-xl border border-stone-700 bg-stone-800/80 px-5 py-3 text-sm font-semibold text-stone-100 transition hover:border-amber-400/50 hover:bg-stone-800"
              >
                Архитектура
              </Link>
              <Link
                to="/quiz"
                className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-300 transition hover:bg-amber-500/20"
              >
                Пройти викторину
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-stone-700/80 bg-stone-950 shadow-xl">
              <img
                src={homeData.heroImage}
                alt={homeData.title}
                className="h-64 w-full object-cover sm:h-72"
              />
              <figcaption className="px-4 py-2.5 text-xs text-stone-400">
                {homeData.heroCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {homeData.highlights.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-stone-800 bg-stone-900/70 p-5"
          >
            <div className="text-2xl font-bold text-amber-400">
              {item.value}
            </div>
            <div className="mt-1 text-sm font-medium text-white">
              {item.label}
            </div>
            <div className="mt-0.5 text-xs text-stone-400">{item.detail}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">
          Три главных факта о храме
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {homeData.facts.map((fact) => (
            <article
              key={fact.title}
              className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6"
            >
              <h3 className="text-lg font-semibold text-amber-300">
                {fact.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">
                {fact.text}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Фотогалерея комплекса</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {homeData.gallery.map((photo) => (
            <figure
              key={photo.title}
              className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/70"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="h-48 w-full object-cover transition duration-300 hover:scale-105"
              />
              <figcaption className="p-4">
                <div className="font-semibold text-white">{photo.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-stone-400">
                  {photo.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
