import { useState } from "react";
import { quizQuestions } from "../data/garniData";

export default function QuizPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [studentName, setStudentName] = useState("");

  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round(
    (answeredCount / quizQuestions.length) * 100,
  );

  const handleSelect = (qIndex, optionIndex) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
  };

  const score = quizQuestions.reduce((acc, q, idx) => {
    return answers[idx] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const getGrade = () => {
    const ratio = score / quizQuestions.length;
    if (ratio >= 0.85)
      return { grade: "5 (Отлично)", title: "Знаток античной Армении" };
    if (ratio >= 0.65)
      return { grade: "4 (Хорошо)", title: "Исследователь Гарни" };
    return { grade: "3 (Удовлетворительно)", title: "Начинающий историк" };
  };

  return (
    <section className="space-y-8 animate-fade-up">
      <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-amber-500/15 blur-3xl animate-pulse-slow" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
              Интерактивная викторина о храме Гарни
            </h1>
            <p className="mt-2 text-sm text-stone-300">
              Ответь на {quizQuestions.length} вопросов и получи электронный
              сертификат проекта.
            </p>
          </div>

          <span className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-300">
            Прогресс: {answeredCount} / {quizQuestions.length}
          </span>
        </div>

        {/* Поле для имени участника */}
        <div className="mt-5 max-w-md">
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Введите ваше имя для сертификата (необязательно)"
            className="w-full rounded-xl border border-stone-700 bg-stone-950/90 px-4 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-stone-800">
          <div
            style={{ width: `${progressPercent}%` }}
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-500 ease-out"
          />
        </div>
      </div>

      <div className="space-y-4">
        {quizQuestions.map((q, qIndex) => (
          <div
            key={q.question}
            className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6 transition hover:border-stone-700"
          >
            <h3 className="text-lg font-bold text-white">
              {qIndex + 1}. {q.question}
            </h3>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {q.options.map((opt, optIndex) => {
                const isSelected = answers[qIndex] === optIndex;
                let styleClass =
                  "border-stone-700 bg-stone-800/70 text-stone-200 hover:-translate-y-0.5 hover:border-amber-400/50";

                if (submitted) {
                  if (optIndex === q.correctIndex) {
                    styleClass =
                      "border-emerald-500 bg-emerald-500/20 text-emerald-200";
                  } else if (isSelected) {
                    styleClass = "border-rose-500 bg-rose-500/20 text-rose-200";
                  }
                } else if (isSelected) {
                  styleClass =
                    "border-amber-400 bg-amber-500/20 text-amber-200 shadow-sm shadow-amber-500/10";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelect(qIndex, optIndex)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition duration-200 ${styleClass}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {submitted && q.explanation && (
              <p className="mt-3.5 rounded-xl border border-stone-800 bg-stone-950/70 px-4 py-2.5 text-xs text-stone-300 animate-fade-up">
                <span className="font-semibold text-amber-300">
                  Пояснение:{" "}
                </span>
                {q.explanation}
              </p>
            )}
          </div>
        ))}
      </div>

      {!submitted ? (
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          disabled={answeredCount < quizQuestions.length}
          className="rounded-xl bg-amber-500 px-7 py-3.5 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Завершить и получить сертификат
        </button>
      ) : (
        <div className="glass-card rounded-3xl border-2 border-amber-400/50 p-8 text-center shadow-2xl animate-fade-up">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
            Сертификат участника · 9 «Г» класс, Школа № 2 г. Веди
          </p>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            {studentName.trim() || "Ученик 9 «Г» класса"}
          </h2>
          <p className="mt-2 text-base text-amber-200">
            Статус: <span className="font-bold">{getGrade().title}</span>
          </p>
          <div className="mx-auto mt-5 flex max-w-md justify-center gap-4">
            <div className="rounded-2xl border border-stone-800 bg-stone-950/80 px-5 py-3">
              <p className="text-xs text-stone-400">Баллы</p>
              <p className="text-xl font-extrabold text-white">
                {score} / {quizQuestions.length}
              </p>
            </div>
            <div className="rounded-2xl border border-stone-800 bg-stone-950/80 px-5 py-3">
              <p className="text-xs text-stone-400">Оценка</p>
              <p className="text-xl font-extrabold text-amber-400">
                {getGrade().grade}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="mt-6 rounded-xl bg-stone-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700"
          >
            Пройти тест заново
          </button>
        </div>
      )}
    </section>
  );
}
