import { useState } from "react";
import { Link } from "react-router-dom";
import { homeData } from "../data/garniData";
import LightboxModal from "./LightboxModal";

export default function HomePage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <div className="space-y-10 sm:space-y-14 animate-fade-up">
      {/* Hero-блок */}
      <section className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-stone-900 shadow-2xl sm:rounded-3xl">
        <div className="relative min-h-[500px] w-full sm:min-h-[480px] lg:h-[520px]">
          <img
            src={homeData.heroImage}
            alt={homeData.title}
            className="absolute inset-0 h-full w-full object-cover object-center transition duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/85 to-stone-950/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/65 to-transparent" />

          <div className="relative flex min-h-[500px] flex-col justify-end px-4 pb-6 pt-10 sm:min-h-[480px] sm:p-8 lg:h-[520px] lg:p-12">
            <span className="w-fit rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-md sm:px-3.5 sm:text-xs">
              {homeData.badge}
            </span>

            <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-white sm:mt-4 sm:text-5xl lg:text-6xl">
              {homeData.title}
            </h1>

            <p className="mt-2 max-w-2xl text-sm font-medium leading-snug text-amber-200/90 sm:mt-3 sm:text-lg">
              {homeData.subtitle}
            </p>

            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-stone-300 sm:mt-3 sm:text-base">
              {homeData.intro}
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link
                to="/history"
                className="rounded-xl bg-amber-500 px-5 py-3 text-center text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/25 transition hover:-translate-y-0.5 hover:bg-amber-400"
              >
                Исследовать историю →
              </Link>
              <Link
                to="/quiz"
                className="rounded-xl border border-stone-700 bg-stone-900/80 px-5 py-3 text-center text-sm font-semibold text-white backdrop-blur-md transition hover:border-amber-400/50 hover:text-amber-300"
              >
                Пройти викторину
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ключевые цифры */}
      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {homeData.highlights.map((item, idx) => (
          <div
            key={item.label}
            style={{ animationDelay: `${idx * 80}ms` }}
            className="glass-card rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-400/40 sm:p-6 animate-fade-up"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 sm:text-xs">
              {item.label}
            </p>
            <p className="mt-1.5 bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-2xl font-extrabold text-transparent sm:mt-2 sm:text-3xl">
              {item.value}
            </p>
            <p className="mt-1 text-xs text-stone-300 sm:mt-1.5">
              {item.detail}
            </p>
          </div>
        ))}
      </section>

      {/* Удивительные факты */}
      <section className="space-y-5 sm:space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Секреты памятника
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Почему Гарни уникален
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {homeData.facts.map((fact) => (
            <div
              key={fact.title}
              className="group rounded-2xl border border-stone-800 bg-stone-900/60 p-5 transition duration-300 hover:border-amber-500/40 hover:bg-stone-900 sm:p-6"
            >
              <span className="inline-block rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300">
                {fact.tag}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white transition group-hover:text-amber-300 sm:text-xl">
                {fact.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">
                {fact.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Интерактивная галерея с увеличением */}
      <section className="space-y-5 sm:space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Фотогалерея (нажмите для увеличения)
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Виды комплекса и ущелья Азат
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {homeData.gallery.map((photo) => (
            <button
              key={photo.title}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/80 text-left transition duration-300 hover:-translate-y-1 hover:border-amber-400/50"
            >
              <div className="relative h-48 overflow-hidden sm:h-56">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <span className="absolute bottom-3 right-3 rounded-lg bg-stone-950/80 px-2.5 py-1 text-xs text-amber-300 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
                  🔍 Увеличить
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-base font-bold text-white sm:text-lg">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-xs text-stone-400 sm:text-sm">
                  {photo.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Памятка путешественнику */}
      <section className="glass-card rounded-2xl p-5 sm:rounded-3xl sm:p-8">
        <h2 className="text-lg font-bold text-white sm:text-2xl">
          Справка о заповеднике «Гарни»
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {homeData.visitorInfo.map((info) => (
            <div
              key={info.label}
              className="rounded-2xl border border-stone-800 bg-stone-950/60 p-4"
            >
              <p className="text-xs text-stone-400">{info.label}</p>
              <p className="mt-1 text-sm font-semibold text-amber-200">
                {info.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <LightboxModal
        item={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
}
