import type { QuizQuestion } from "../../types/quiz";
import { Card } from "../ui/Card";

interface QuizPreviewCardProps {
  question: QuizQuestion;
}

export function QuizPreviewCard({ question }: QuizPreviewCardProps) {
  return (
    <Card>
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-50">{question.question}</h2>

        <ul className="space-y-2">
          {question.options.map((option, index) => (
            <li
              key={`${question.id}-${index}`}
              className="rounded-xl bg-slate-800 px-3 py-2 text-sm text-slate-200"
            >
              {option}
            </li>
          ))}
        </ul>

        <p className="text-sm text-slate-400">
          Correction et explication prévues en phase suivante.
        </p>
      </div>
    </Card>
  );
}