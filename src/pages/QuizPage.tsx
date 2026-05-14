// src/pages/QuizPage.tsx
import { useState } from "react";
import { QuizQuestionCard } from "../components/pedagogy/QuizQuestionCard";
import { QuizResultCard } from "../components/pedagogy/QuizResultCard";
import { QuizThemeCard } from "../components/pedagogy/QuizThemeCard";
import { Card } from "../components/ui/Card";
import { SectionTitle } from "../components/ui/SectionTitle";
import { quizQuestions, quizThemes } from "../data/quiz";
import type { QuizBadge, QuizQuestion, QuizTheme } from "../types/quiz";

type QuizStep = "themes" | "questions" | "results";

function shuffleQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  return [...questions].sort(() => Math.random() - 0.5);
}

function buildAlternatingSelection(theme: QuizTheme): QuizQuestion[] {
  const bank = quizQuestions.filter((question) => question.themeId === theme.id);
  const scenarios = shuffleQuestions(
    bank.filter((question) => question.questionKind === "scenario")
  );
  const knowledge = shuffleQuestions(
    bank.filter((question) => question.questionKind === "knowledge")
  );

  const selected: QuizQuestion[] = [];
  const targetPairs = Math.floor(theme.questionLimit / 2);

  for (let index = 0; index < targetPairs; index += 1) {
    if (scenarios[index]) selected.push(scenarios[index]);
    if (knowledge[index]) selected.push(knowledge[index]);
  }

  return selected.slice(0, theme.questionLimit);
}



function calculateScore(questions: QuizQuestion[], answers: Record<string, number>): number {
  return questions.reduce((total, question) => {
    return answers[question.id] === question.correctOptionIndex ? total + 1 : total;
  }, 0);
}

function getQuizBadge(score: number, total: number): QuizBadge {
  const ratio = total === 0 ? 0 : score / total;

  if (ratio >= 0.9) {
    return {
      label: "Maîtrise sécurité",
      message:
        "Très solide : tu comprends les priorités, les équipements et les conséquences des erreurs.",
    };
  }

  if (ratio >= 0.75) {
    return {
      label: "Réflexe atelier",
      message:
        "Bon niveau : les réflexes principaux sont présents, avec quelques points à consolider.",
    };
  }

  if (ratio >= 0.5) {
    return {
      label: "Observateur",
      message:
        "Tu repères plusieurs dangers, mais les corrections doivent encore renforcer tes priorités.",
    };
  }

  return {
    label: "Vigilant",
    message:
      "Tu es entré dans la démarche. Recommence lentement pour construire des réflexes sûrs.",
  };
}

export function QuizPage() {
  const [currentStep, setCurrentStep] = useState<QuizStep>("themes");
  const [selectedTheme, setSelectedTheme] = useState<QuizTheme | null>(null);
  const [selectedQuestions, setSelectedQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const currentQuestion = selectedQuestions[currentQuestionIndex];
  const score = calculateScore(selectedQuestions, answers);
  const badge = getQuizBadge(score, selectedQuestions.length);

  const startTheme = (theme: QuizTheme) => {
    setSelectedTheme(theme);
    setSelectedQuestions(buildAlternatingSelection(theme));
    setCurrentQuestionIndex(0);
    setAnswers({});
    setCurrentStep("questions");
  };

  const selectOption = (optionIndex: number) => {
    if (!currentQuestion) return;

    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const goToNextQuestion = () => {
    setCurrentQuestionIndex((previousIndex) =>
      Math.min(previousIndex + 1, selectedQuestions.length - 1)
    );
  };

  const goToPreviousQuestion = () => {
    setCurrentQuestionIndex((previousIndex) => Math.max(previousIndex - 1, 0));
  };

  const restartQuiz = () => {
    if (!selectedTheme) return;
    setSelectedQuestions(buildAlternatingSelection(selectedTheme));
    setCurrentQuestionIndex(0);
    setAnswers({});
    setCurrentStep("questions");
  };

  const backToThemes = () => {
    setCurrentStep("themes");
    setSelectedTheme(null);
    setSelectedQuestions([]);
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  if (currentStep === "questions" && selectedTheme && currentQuestion) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <SectionTitle
          title={selectedTheme.title}
          subtitle="Analyse la situation ou le contexte, puis choisis la réponse la plus sûre."
        />

        <QuizQuestionCard
          question={currentQuestion}
          questionIndex={currentQuestionIndex}
          totalQuestions={selectedQuestions.length}
          selectedOptionIndex={answers[currentQuestion.id]}
          onSelectOption={selectOption}
          onNext={goToNextQuestion}
          onPrevious={goToPreviousQuestion}
          onFinish={() => setCurrentStep("results")}
        />
      </div>
    );
  }

  if (currentStep === "results" && selectedTheme) {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <SectionTitle
          title={`Résultats — ${selectedTheme.title}`}
          subtitle="Chaque correction transforme une erreur possible en réflexe de sécurité."
        />

        <QuizResultCard
          questions={selectedQuestions}
          answers={answers}
          score={score}
          badge={badge}
          onRestart={restartQuiz}
          onBackToThemes={backToThemes}
        />
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-4xl border border-orange-300/20 bg-[#160d08] p-6 shadow-[0_26px_80px_rgba(9,5,3,0.55)] md:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(249,115,22,0.22),transparent_22rem),linear-gradient(135deg,rgba(255,237,213,0.04),transparent_45%)]" />
        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-orange-400/70 to-transparent" />

        <div className="relative space-y-5">
          <SectionTitle
            title="Teste ta compréhension !"
            subtitle="Réponds à des questions de connaissance et à des mises en situation réalistes pour vérifier ta compréhension des risques, des réflexes et des équipements de sécurité en atelier."
          />

          <Card className="border-orange-400/25">
            <p className="text-sm leading-7 text-orange-100/75">
              Chaque module alterne analyse de situation et compréhension technique pour
              entraîner une lecture attentive des dangers, des protections et des bons
              réflexes en atelier.
            </p>
          </Card>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {quizThemes.map((theme) => (
          <QuizThemeCard
            key={theme.id}
            theme={theme}
            onStart={startTheme}
          />
        ))}
      </div>
    </div>
  );
}