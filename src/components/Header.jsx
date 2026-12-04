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
    <header className="sticky top-0 z-20 border-b border-stone-800 bg-stone-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <NavLink
          to="/"
          end
          className="text-xl font-bold tracking-wide text-amber-400"
        >
          Храм Гарни
        </NavLink>

        <nav className="flex flex-wrap items-center gap-2">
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
