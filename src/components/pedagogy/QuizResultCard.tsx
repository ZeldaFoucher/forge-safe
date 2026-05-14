// src/components/pedagogy/QuizResultCard.tsx
import type { QuizBadge, QuizQuestion } from "../../types/quiz";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

interface QuizResultCardProps {
  questions: QuizQuestion[];
  answers: Record<string, number>;
  score: number;
  badge: QuizBadge;
  onRestart: () => void;
  onBackToThemes: () => void;
}

export function QuizResultCard({
  questions,
  answers,
  score,
  badge,
  onRestart,
  onBackToThemes,
}: QuizResultCardProps) {
  const totalQuestions = questions.length;
  const wrongAnswers = totalQuestions - score;

  return (
    <div className="space-y-7">
      <Card className="border-orange-400/25 p-6 md:p-8">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-300">
              Bilan de compréhension
            </p>
            <h2 className="mt-2 text-3xl font-black text-orange-50 md:text-4xl">
              {score} / {totalQuestions}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-orange-200/10 bg-[#090503]/45 p-4">
              <p className="text-sm text-orange-100/50">Badge</p>
              <p className="mt-1 font-bold text-orange-100">{badge.label}</p>
            </div>

            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-500/10 p-4">
              <p className="text-sm text-emerald-200">Réponses justes</p>
              <p className="mt-1 text-xl font-black text-emerald-100">{score}</p>
            </div>

            <div className="rounded-2xl border border-rose-300/20 bg-rose-500/10 p-4">
              <p className="text-sm text-rose-200">À revoir</p>
              <p className="mt-1 text-xl font-black text-rose-100">
                {wrongAnswers}
              </p>
            </div>
          </div>

          <p className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm leading-7 text-amber-100 md:p-5">
            {badge.message}
          </p>

          <div className="flex flex-col gap-3 border-t border-orange-200/10 pt-6 sm:flex-row">
            <Button type="button" onClick={onRestart}>
              Nouveau tirage
            </Button>
            <Button type="button" variant="secondary" onClick={onBackToThemes}>
              Retour aux quiz
            </Button>
          </div>
        </div>
      </Card>

      <div className="space-y-5">
        {questions.map((question, index) => {
          const userAnswerIndex = answers[question.id];
          const isCorrect = userAnswerIndex === question.correctOptionIndex;

          return (
            <Card
              key={question.id}
              className={`p-5 md:p-6 ${
                isCorrect ? "border-emerald-400/25" : "border-rose-400/25"
              }`}
            >
              <div className="space-y-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="font-bold leading-7 text-orange-50">
                    {index + 1}. {question.question}
                  </h3>

                  <span
                    className={`w-fit shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${
                      isCorrect
                        ? "border-emerald-300/25 bg-emerald-500/10 text-emerald-100"
                        : "border-rose-300/25 bg-rose-500/10 text-rose-100"
                    }`}
                  >
                    {isCorrect ? "Juste" : "À revoir"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 text-sm leading-7 md:grid-cols-2">
                  <p className="rounded-2xl border border-orange-200/10 bg-[#090503]/45 p-4 text-orange-100/70">
                    <span className="font-bold text-orange-100">Ta réponse : </span>
                    {question.options[userAnswerIndex]}
                  </p>

                  <p className="rounded-2xl border border-emerald-300/20 bg-emerald-500/10 p-4 text-emerald-100">
                    <span className="font-bold">Réponse attendue : </span>
                    {question.options[question.correctOptionIndex]}
                  </p>
                </div>

                <div className="space-y-3 text-sm leading-7">
                  <p className="rounded-2xl border border-orange-200/10 bg-[#090503]/45 p-4 text-orange-100/75">
                    <span className="font-bold text-orange-100">Explication : </span>
                    {question.explanation}
                  </p>

                  <p className="rounded-2xl border border-cyan-300/20 bg-cyan-500/10 p-4 text-cyan-100">
                    <span className="font-bold">Réflexe à retenir : </span>
                    {question.preventionTip}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}