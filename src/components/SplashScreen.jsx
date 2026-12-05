import { useEffect, useState } from "react";

export default function SplashScreen({ onFinish }) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Через 1.7 сек запускаем плавное исчезновение
    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 1700);

    // Через 2.2 сек полностью убираем заставку
    const removeTimer = setTimeout(() => {
      onFinish();
    }, 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-stone-950 px-6 text-center transition-all duration-500 ease-out ${
        fadingOut ? "pointer-events-none opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      {/* Фоновое золотистое свечение */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-amber-500/15 blur-3xl animate-pulse" />

      {/* Декоративная карточка */}
      <div className="relative max-w-lg rounded-3xl border border-amber-500/30 bg-stone-900/80 px-8 py-10 shadow-2xl shadow-amber-500/10 backdrop-blur-md animate-splash-in">
        {/* Верхний античный орнамент-линия */}
        <div className="mx-auto mb-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-400" />
          <span className="h-2 w-2 rotate-45 border border-amber-400 bg-amber-400/30" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-400" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400/90">
          Образовательный проект
        </p>

        <h1 className="mt-3 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
          9 «Г» класс
        </h1>

        <p className="mt-2 text-lg font-medium text-stone-200 sm:text-xl">
          Школа № 2 города Веди
        </p>

        {/* Прогресс-линия загрузки снизу */}
        <div className="mx-auto mt-7 h-1 w-44 overflow-hidden rounded-full bg-stone-800">
          <div className="h-full rounded-full bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 animate-splash-bar" />
        </div>
      </div>
    </div>
  );
}