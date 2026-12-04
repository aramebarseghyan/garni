import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import HistoryPage from "./components/HistoryPage";
import ArchitecturePage from "./components/ArchitecturePage";
import GlossaryPage from "./components/GlossaryPage";
import QuizPage from "./components/QuizPage";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
        <Header />
        <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/quiz" element={<QuizPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
