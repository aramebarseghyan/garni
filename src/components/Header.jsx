import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Главная", end: true },
  { to: "/history", label: "История" },
  { to: "/architecture", label: "Архитектура" },
  { to: "/glossary", label: "Словарик" },
  { to: "/quiz", label: "Викторина" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-800/90 bg-stone-950/80 shadow-[0_10px_40px_rgba(0,0,0,.18)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          end
          className="group flex items-center gap-3 text-lg font-bold tracking-wide text-white"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-amber-400/30 bg-gradient-to-br from-amber-400/25 to-amber-600/5 text-sm text-amber-300 shadow-[0_8px_30px_rgba(245,158,11,.08)] transition group-hover:-translate-y-0.5">
            Г
          </span>
          <span>
            Храм <span className="text-amber-400">Гарни</span>
          </span>
        </NavLink>

        <nav className="order-2 flex w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-stone-800/80 bg-stone-900/60 p-1 sm:order-none sm:w-auto sm:overflow-visible">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-amber-500 text-stone-950"
                    : "text-stone-300 hover:bg-stone-800 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
