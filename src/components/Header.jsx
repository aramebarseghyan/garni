import { useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Главная" },
  { to: "/history", label: "История" },
  { to: "/architecture", label: "Архитектура" },
  { to: "/glossary", label: "Глоссарий" },
  { to: "/quiz", label: "Викторина" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-amber-500/15 bg-stone-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <NavLink to="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-500/20 to-amber-700/10 text-lg font-black text-amber-400 shadow-inner transition group-hover:scale-105 group-hover:border-amber-400">
            🏛
          </div>
          <div>
            <span className="block text-base font-extrabold tracking-tight text-white">
              ГАРНИ <span className="text-amber-400">77 г. н.э.</span>
            </span>
            <span className="block text-[11px] text-stone-400">
              9 «Г» · Школа № 2 г. Веди
            </span>
          </div>
        </NavLink>

        {/* Десктопное меню */}
        <nav className="hidden items-center gap-1.5 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-amber-500 text-stone-950 font-semibold shadow-lg shadow-amber-500/20"
                    : "text-stone-300 hover:bg-stone-800/80 hover:text-amber-300"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Кнопка мобильного меню */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-800 bg-stone-900 text-stone-200 md:hidden"
          aria-label="Меню"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Мобильная навигация */}
      {menuOpen && (
        <nav className="flex flex-col gap-1.5 border-t border-stone-800 bg-stone-950 px-4 py-4 md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-amber-500 text-stone-950 font-semibold"
                    : "text-stone-300 hover:bg-stone-900"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
