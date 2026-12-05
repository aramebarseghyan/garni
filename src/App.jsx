import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import HistoryPage from "./components/HistoryPage";
import ArchitecturePage from "./components/ArchitecturePage";
import GlossaryPage from "./components/GlossaryPage";
import QuizPage from "./components/QuizPage";
import SplashScreen from "./components/SplashScreen";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 350);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <div className="flex min-h-screen flex-col overflow-x-hidden bg-stone-950 text-stone-100 selection:bg-amber-500 selection:text-stone-950">
        <Header />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/quiz" element={<QuizPage />} />
          </Routes>
        </main>

        <footer className="mt-12 border-t border-stone-800/80 bg-stone-950 py-6 sm:mt-16 sm:py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <div>
              <p className="text-sm font-bold text-white">
                Образовательный проект · Храм Гарни (I век н.э.)
              </p>
              <p className="mt-1 text-xs text-stone-400">
                Выполнил ученик 9 «Г» класса · Школа № 2 города Веди
              </p>
            </div>
            <p className="text-xs text-amber-400/80">
              Котайкская область, Республика Армения
            </p>
          </div>
        </footer>

        {showTopBtn && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-amber-500 text-lg font-bold text-stone-950 shadow-xl shadow-amber-500/30 transition hover:scale-110 hover:bg-amber-400 sm:bottom-6 sm:right-6"
            aria-label="Наверх"
          >
            ↑
          </button>
        )}
      </div>
    </BrowserRouter>
  );
}
