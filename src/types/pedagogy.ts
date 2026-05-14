// src/types/pedagogy.ts
export type RiskLevel = "low" | "medium" | "high";

export type RiskCategory =
  | "fire"
  | "chemical"
  | "tool"
  | "posture"
  | "electrical"
  | "general"
  | "thermal"
  | "visual"
  | "auditory"
  | "respiratory"
  | "vibration"
  | "laser"
  | "ultrasound"
  | "psychological"
  | "storage"
  | "circulation"
  | "explosion"
  | "ergonomic";

export interface RiskItem {
  id: string;
  title: string;
  category: RiskCategory;
  level: RiskLevel;
  shortDescription: string;
  danger: string;
  goodReflex: string;
}

export interface ReflexSheet {
  id: string;
  title: string;
  situation: string;
  steps: string[];
  warning?: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  purpose: string;
  whenToUse: string;
  commonMistake?: string;
}

export interface ScenarioItem {
  id: string;
  title: string;
  context: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}