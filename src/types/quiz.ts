// src/types/quiz.ts
export type QuizThemeColor = "orange" | "amber" | "emerald" | "rose" | "cyan" | "slate";
export type QuizDifficulty = "initiation" | "atelier" | "expert";
export type QuizQuestionKind = "scenario" | "knowledge";

export interface QuizTheme {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: QuizThemeColor;
  contentTags: string[];
  questionLimit: number;
}

export interface QuizQuestion {
  id: string;
  themeId: string;
  questionKind: QuizQuestionKind;
  difficulty: QuizDifficulty;
  situation?: string;
  knowledgeContext?: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  preventionTip: string;
  riskIds?: string[];
  equipmentIds?: string[];
}

export interface QuizBadge {
  label: "Vigilant" | "Observateur" | "Réflexe atelier" | "Maîtrise sécurité";
  message: string;
}