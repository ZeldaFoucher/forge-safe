// src/data/reflexes.ts
import type { ReflexSheet } from "../types/pedagogy";

export const reflexes: ReflexSheet[] = [
  {
    id: "fire-start",
    title: "Départ de feu",
    situation: "Une flamme, une fumée ou une odeur de brûlé apparaît au poste.",
    steps: [
      "Couper immédiatement la source de chaleur si cela peut être fait sans danger.",
      "Alerter les personnes autour de soi.",
      "S’éloigner du danger et laisser l’accès libre aux secours.",
      "Prévenir le responsable ou suivre la procédure d’évacuation.",
    ],
    warning: "Ne jamais tenter d’éteindre un feu si la situation paraît déjà incontrôlable.",
  },
  {
    id: "chemical-contact",
    title: "Contact avec un produit chimique",
    situation: "Un produit touche la peau, les yeux ou les vêtements.",
    steps: [
      "Arrêter immédiatement la manipulation.",
      "Éloigner le produit et éviter de contaminer d’autres zones.",
      "Rincer abondamment la zone touchée si la procédure de sécurité le prévoit.",
      "Prévenir un responsable et identifier le produit concerné.",
    ],
    warning: "Ne pas attendre que la douleur apparaisse pour réagir.",
  },
  {
    id: "tool-injury",
    title: "Coupure ou blessure avec un outil",
    situation: "Une personne se coupe, se pique ou se blesse pendant une manipulation.",
    steps: [
      "Poser l’outil et sécuriser immédiatement le poste.",
      "Éviter de toucher la plaie avec des mains sales.",
      "Prévenir un responsable ou une personne formée aux premiers secours.",
      "Nettoyer ou protéger la blessure selon les consignes de l’atelier.",
    ],
    warning: "Même une petite blessure doit être signalée si elle vient d’un outil sale ou métallique.",
  },
  {
    id: "unknown-risk",
    title: "Situation douteuse",
    situation: "Un geste, un produit ou une machine semble dangereux ou mal compris.",
    steps: [
      "S’arrêter avant de continuer.",
      "Ne pas improviser seul.",
      "Demander une explication ou une démonstration.",
      "Reprendre uniquement lorsque le risque est compris.",
    ],
    warning: "En atelier, un doute est une raison suffisante pour interrompre l’action.",
  },
];