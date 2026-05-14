// src/components/pedagogy/QuizQuestionCard.tsx
import type { QuizQuestion } from "../../types/quiz";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

interface QuizQuestionCardProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  selectedOptionIndex?: number;
  onSelectOption: (optionIndex: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  onFinish: () => void;
}

const difficultyLabels: Record<QuizQuestion["difficulty"], string> = {
  initiation: "Initiation",
  atelier: "Atelier",
  expert: "Expert",
};

const kindLabels: Record<QuizQuestion["questionKind"], string> = {
  scenario: "Mise en situation",
  knowledge: "Compréhension",
};

export function QuizQuestionCard({
  question,
  questionIndex,
  totalQuestions,
  selectedOptionIndex,
  onSelectOption,
  onNext,
  onPrevious,
  onFinish,
}: QuizQuestionCardProps) {
  const isFirstQuestion = questionIndex === 0;
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const progressPercent = Math.round(((questionIndex + 1) / totalQuestions) * 100);
  const context =
    question.questionKind === "scenario"
      ? question.situation
      : question.knowledgeContext;

  return (
    <Card className="space-y-8 border-orange-400/25 p-6 md:p-8">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold uppercase tracking-[0.16em] text-orange-100/50">
          <span>
            Question {questionIndex + 1} / {totalQuestions}
          </span>
          <span>
            {kindLabels[question.questionKind]} · {difficultyLabels[question.difficulty]}
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-[#090503]">
          <div
            className="h-full rounded-full bg-linear-to-r from-orange-600 via-orange-400 to-amber-200 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {context ? (
        <div className="rounded-2xl border border-orange-400/20 bg-orange-500/10 p-5 md:p-6">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-300">
            {kindLabels[question.questionKind]}
          </p>
          <p className="mt-3 text-sm leading-7 text-orange-100/80">
            {context}
          </p>
        </div>
      ) : null}

      <div className="space-y-5">
        <h2 className="text-xl font-bold leading-8 text-orange-50 md:text-2xl md:leading-9">
          {question.question}
        </h2>

        <div className="space-y-4">
          {question.options.map((option, index) => {
            const isSelected = selectedOptionIndex === index;

            return (
              <button
                key={`${question.id}-${index}`}
                type="button"
                onClick={() => onSelectOption(index)}
                className={`min-h-16 w-full rounded-2xl border px-5 py-4 text-left text-sm leading-7 transition duration-200 ${
                  isSelected
                    ? "border-orange-300/70 bg-orange-500/20 text-orange-50 shadow-[0_0_18px_rgba(249,115,22,0.18)]"
                    : "border-orange-200/10 bg-[#090503]/45 text-orange-100/70 hover:border-orange-300/35 hover:text-orange-50"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-orange-200/10 pt-6 sm:flex-row sm:justify-between">
        <Button
          type="button"
          variant="secondary"
          onClick={onPrevious}
          disabled={isFirstQuestion}
        >
          Précédent
        </Button>

        {isLastQuestion ? (
          <Button
            type="button"
            onClick={onFinish}
            disabled={selectedOptionIndex === undefined}
          >
            Valider le quiz
          </Button>
        ) : (
          <Button
            type="button"
            onClick={onNext}
            disabled={selectedOptionIndex === undefined}
          >
            Question suivante
          </Button>
        )}
      </div>
    </Card>
  );
}