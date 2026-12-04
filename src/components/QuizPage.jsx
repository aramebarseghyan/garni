import { useState } from "react";
import { quizQuestions } from "../data/garniData";

export default function QuizPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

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

  return (
    <section className="space-y-8 animate-fade-up">
      <div className="relative overflow-hidden rounded-3xl border border-stone-800 bg-gradient-to-r from-stone-900 via-stone-900 to-amber-950/30 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-amber-500/15 blur-3xl animate-pulse-slow" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Викторина о храме Гарни
            </h2>
            <p className="mt-2 text-stone-300">
              Ответь на {quizQuestions.length} вопросов и проверь знания перед
              защитой проекта.
            </p>
          </div>

          <span className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
            Отвечено: {answeredCount} из {quizQuestions.length}
          </span>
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
            style={{ animationDelay: `${qIndex * 70}ms` }}
            className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6 transition-all duration-300 hover:border-stone-700 animate-fade-up"
          >
            <h3 className="text-lg font-semibold text-white">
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
              <p className="mt-3.5 rounded-xl border border-stone-800 bg-stone-950/60 px-3.5 py-2.5 text-xs text-stone-300 animate-fade-up">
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
          className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-950 transition duration-200 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Проверить результаты
        </button>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6 animate-fade-up">
          <div>
            <p className="text-lg font-semibold text-white">
              Ваш результат: {score} из {quizQuestions.length}
            </p>
            <p className="mt-1 text-xs text-amber-200/80">
              {score === quizQuestions.length
                ? "Отличный результат! Все факты о храме Гарни усвоены."
                : "Хорошая попытка! Пояснения под вопросами помогут закрепить детали."}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl bg-stone-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700"
          >
            Пройти заново
          </button>
        </div>
      )}
    </section>
  );
}
