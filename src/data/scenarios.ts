// src/data/scenarios.ts
import type { ScenarioItem } from "../types/pedagogy";

export const scenarios: ScenarioItem[] = [
  {
    id: "scenario-hot-metal",
    title: "La pièce semble froide",
    context: "Après une opération de chauffe, une pièce métallique est posée sur le poste.",
    question: "Quel est le bon réflexe avant de la toucher ?",
    options: [
      "La prendre rapidement avec les doigts.",
      "La toucher légèrement pour tester la température.",
      "Utiliser un outil adapté pour la manipuler.",
      "Souffler dessus puis la prendre.",
    ],
    correctOptionIndex: 2,
    explanation:
      "Une pièce métallique peut rester chaude sans signe visible. Il faut utiliser un outil adapté.",
  },
  {
    id: "scenario-unlabeled-bottle",
    title: "Le flacon sans étiquette",
    context: "Un flacon est posé près du poste, mais son contenu n’est pas clairement identifié.",
    question: "Que faut-il faire ?",
    options: [
      "Le sentir pour deviner le produit.",
      "L’utiliser seulement en petite quantité.",
      "Le laisser ouvert pour voir s’il s’évapore.",
      "Ne pas l’utiliser et demander une vérification.",
    ],
    correctOptionIndex: 3,
    explanation:
      "Un produit non identifié ne doit pas être manipulé. Il doit être vérifié avant usage.",
  },
  {
    id: "scenario-rushed-cutting",
    title: "La découpe rapide",
    context: "Une découpe paraît très simple et ne doit durer que quelques secondes.",
    question: "Quelle attitude est la plus sûre ?",
    options: [
      "Garder les protections même pour une opération courte.",
      "Retirer les lunettes pour mieux voir.",
      "Tenir la pièce à main levée.",
      "Accélérer pour terminer plus vite.",
    ],
    correctOptionIndex: 0,
    explanation:
      "Les accidents arrivent aussi pendant les opérations courtes. Les protections restent nécessaires.",
  },
  {
    id: "scenario-cluttered-bench",
    title: "Le poste encombré",
    context: "Des outils, papiers et objets inutiles sont accumulés autour de la zone de travail.",
    question: "Quel problème cela crée-t-il ?",
    options: [
      "Cela rend seulement le poste moins esthétique.",
      "Cela augmente les risques de chute, brûlure, erreur ou départ de feu.",
      "Cela n’a pas d’importance si l’on travaille lentement.",
      "Cela protège les outils en les gardant proches.",
    ],
    correctOptionIndex: 1,
    explanation:
      "Un poste encombré augmente les risques et rend les gestes moins précis.",
  },
];