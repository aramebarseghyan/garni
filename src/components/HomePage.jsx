import { useState } from "react";
import { Link } from "react-router-dom";
import { homeData } from "../data/garniData";
import LightboxModal from "./LightboxModal";

export default function HomePage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <div className="space-y-14 animate-fade-up">
      {/* Hero-блок с фоновым фото */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-stone-900 shadow-2xl">
        <div className="relative h-[440px] sm:h-[500px] w-full">
          <img
            src={homeData.heroImage}
            alt={homeData.title}
            className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-950/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/45 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-12">
            <span className="w-fit rounded-full border border-amber-400/40 bg-amber-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-md">
              {homeData.badge}
            </span>

            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              {homeData.title}
            </h1>

            <p className="mt-3 max-w-2xl text-base font-medium text-amber-200/90 sm:text-lg">
              {homeData.subtitle}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-base">
              {homeData.intro}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/history"
                className="rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/25 transition hover:-translate-y-0.5 hover:bg-amber-400"
              >
                Исследовать историю →
              </Link>
              <Link
                to="/quiz"
                className="rounded-xl border border-stone-700 bg-stone-900/80 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-amber-400/50 hover:text-amber-300"
              >
                Пройти викторину
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ключевые цифры */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {homeData.highlights.map((item, idx) => (
          <div
            key={item.label}
            style={{ animationDelay: `${idx * 80}ms` }}
            className="glass-card rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-400/40 animate-fade-up"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              {item.label}
            </p>
            <p className="mt-2 bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-3xl font-extrabold text-transparent">
              {item.value}
            </p>
            <p className="mt-1.5 text-xs text-stone-300">{item.detail}</p>
          </div>
        ))}
      </section>

      {/* Удивительные факты */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Секреты памятника
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Почему Гарни уникален
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {homeData.facts.map((fact) => (
            <div
              key={fact.title}
              className="group rounded-2xl border border-stone-800 bg-stone-900/60 p-6 transition duration-300 hover:border-amber-500/40 hover:bg-stone-900"
            >
              <span className="inline-block rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300">
                {fact.tag}
              </span>
              <h3 className="mt-3 text-xl font-bold text-white group-hover:text-amber-300 transition">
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
      <section className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Фотогалерея (нажмите для увеличения)
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Виды комплекса и ущелья Азат
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {homeData.gallery.map((photo) => (
            <button
              key={photo.title}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/80 text-left transition duration-300 hover:-translate-y-1 hover:border-amber-400/50"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <span className="absolute bottom-3 right-3 rounded-lg bg-stone-950/80 px-2.5 py-1 text-xs text-amber-300 opacity-0 transition group-hover:opacity-100">
                  🔍 Увеличить
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white">{photo.title}</h3>
                <p className="mt-1.5 text-sm text-stone-400">
                  {photo.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Памятка путешественнику */}
      <section className="glass-card rounded-3xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          Справка о заповеднике «Гарни»
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
