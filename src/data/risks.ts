// src/data/risks.ts
import type { RiskItem } from "../types/pedagogy";

export const risks: RiskItem[] = [
  {
    id: "molten-metal-projection",
    title: "Projection de métal en fusion",
    category: "thermal",
    level: "high",
    shortDescription:
      "Une projection de métal fondu peut provoquer des brûlures extrêmement graves.",
    danger:
      "Le métal en fusion atteint des températures très élevées et peut provoquer des lésions cutanées immédiates.",
    goodReflex:
      "Toujours utiliser les protections thermiques adaptées et garder une distance de sécurité.",
  },
  {
    id: "hot-surface-contact",
    title: "Contact avec une surface chaude",
    category: "thermal",
    level: "medium",
    shortDescription:
      "Certaines machines ou pièces restent brûlantes après utilisation.",
    danger:
      "Un simple contact peut provoquer une brûlure sévère malgré l’absence de signe visible.",
    goodReflex:
      "Toujours manipuler les pièces chauffées avec des outils adaptés.",
  },
  {
    id: "heat-exhaustion",
    title: "Malaise lié à la chaleur",
    category: "thermal",
    level: "high",
    shortDescription:
      "La chaleur prolongée peut provoquer fatigue, vertiges et déshydratation.",
    danger:
      "La baisse de vigilance augmente fortement le risque d’erreur et d’accident.",
    goodReflex:
      "Boire régulièrement, faire des pauses et éviter les expositions prolongées.",
  },
  {
    id: "infrared-radiation",
    title: "Rayonnement infrarouge",
    category: "visual",
    level: "high",
    shortDescription:
      "Le métal en fusion peut exposer les yeux et la peau à un rayonnement intense.",
    danger:
      "Une exposition prolongée peut irriter la peau et augmenter les risques d’atteinte oculaire.",
    goodReflex:
      "Utiliser des écrans, lunettes filtrantes et éviter de fixer directement la source de chaleur.",
  },
  {
    id: "metal-dust-inhalation",
    title: "Inhalation de poussières métalliques",
    category: "respiratory",
    level: "high",
    shortDescription:
      "Les poussières fines de métal peuvent pénétrer profondément dans les poumons.",
    danger:
      "Certaines particules sont toxiques, allergènes ou cancérogènes.",
    goodReflex:
      "Utiliser une aspiration efficace et éviter toute dispersion de poussière.",
  },
  {
    id: "silica-exposure",
    title: "Exposition à la silice",
    category: "respiratory",
    level: "high",
    shortDescription:
      "Les poussières de silice peuvent provoquer des maladies pulmonaires graves.",
    danger:
      "Les particules très fines restent longtemps dans l’air et peuvent entraîner une silicose.",
    goodReflex:
      "Porter une protection respiratoire adaptée et limiter la poussière à la source.",
  },
  {
    id: "poor-ventilation",
    title: "Ventilation insuffisante",
    category: "respiratory",
    level: "high",
    shortDescription:
      "Une aspiration faible laisse les fumées, vapeurs et poussières dans l’air.",
    danger:
      "L’exposition répétée augmente les risques respiratoires, chimiques et allergiques.",
    goodReflex:
      "Vérifier l’aspiration, travailler au plus près du captage et signaler toute panne.",
  },
  {
    id: "dry-sweeping-dust",
    title: "Balayage à sec des poussières",
    category: "respiratory",
    level: "medium",
    shortDescription:
      "Le balayage à sec remet les poussières fines en suspension dans l’air.",
    danger:
      "Les particules peuvent être inhalées ou contaminer d’autres surfaces de l’atelier.",
    goodReflex:
      "Nettoyer avec chiffon humide ou aspirateur adapté, jamais avec soufflette ou balai à sec.",
  },
  {
    id: "acid-splash",
    title: "Projection d’acide",
    category: "chemical",
    level: "high",
    shortDescription:
      "Les bains acides peuvent provoquer des brûlures chimiques graves.",
    danger:
      "Une éclaboussure peut atteindre la peau ou les yeux et causer des lésions profondes.",
    goodReflex:
      "Porter lunettes, gants et protections adaptées lors des manipulations.",
  },
  {
    id: "cyanide-gas",
    title: "Dégagement gazeux toxique",
    category: "chemical",
    level: "high",
    shortDescription:
      "Le mélange accidentel de certains produits peut libérer des gaz mortels.",
    danger:
      "Les vapeurs toxiques peuvent provoquer une intoxication aiguë très rapide.",
    goodReflex:
      "Ne jamais mélanger des produits sans procédure claire et ventilation adaptée.",
  },
  {
    id: "solvent-vapors",
    title: "Vapeurs de solvants",
    category: "chemical",
    level: "medium",
    shortDescription:
      "Les solvants dégagent des vapeurs nocives pour le système nerveux.",
    danger:
      "Une exposition répétée peut provoquer maux de tête, vertiges et irritation pulmonaire.",
    goodReflex:
      "Toujours travailler dans une zone ventilée.",
  },
  {
    id: "unlabeled-chemical",
    title: "Produit chimique non identifié",
    category: "chemical",
    level: "high",
    shortDescription:
      "Un flacon sans étiquette claire expose à une manipulation dangereuse.",
    danger:
      "Le produit peut être corrosif, toxique, inflammable ou incompatible avec d’autres substances.",
    goodReflex:
      "Ne jamais utiliser un produit non identifié et demander une vérification.",
  },
  {
    id: "caustic-bath",
    title: "Bain basique caustique",
    category: "chemical",
    level: "high",
    shortDescription:
      "Les bains de soude ou d’ammoniaque peuvent attaquer la peau et les yeux.",
    danger:
      "Les projections ou immersions accidentelles peuvent provoquer des lésions graves.",
    goodReflex:
      "Manipuler avec gants adaptés, lunettes et procédure claire.",
  },
  {
    id: "skin-allergy-nickel",
    title: "Allergie de contact aux métaux",
    category: "chemical",
    level: "medium",
    shortDescription:
      "Certains métaux comme le nickel peuvent provoquer des réactions cutanées.",
    danger:
      "Les contacts répétés peuvent déclencher eczéma, irritation ou hypersensibilisation.",
    goodReflex:
      "Limiter le contact direct et utiliser des gants adaptés aux produits et matériaux.",
  },
  {
    id: "eye-fatigue",
    title: "Fatigue visuelle intense",
    category: "visual",
    level: "medium",
    shortDescription:
      "Le travail de précision sollicite fortement les yeux.",
    danger:
      "La fatigue visuelle réduit la précision et augmente les erreurs de manipulation.",
    goodReflex:
      "Faire des pauses régulières et optimiser l’éclairage du poste.",
  },
  {
    id: "laser-eye-exposure",
    title: "Exposition au laser",
    category: "laser",
    level: "high",
    shortDescription:
      "Les soudures laser peuvent endommager gravement les yeux.",
    danger:
      "Une exposition directe ou réfléchie peut altérer la rétine.",
    goodReflex:
      "Utiliser les protections oculaires spécifiques au laser.",
  },
  {
    id: "poor-lighting",
    title: "Éclairage insuffisant",
    category: "visual",
    level: "medium",
    shortDescription:
      "Un poste mal éclairé augmente l’effort visuel et les gestes imprécis.",
    danger:
      "Les zones d’ombre favorisent les erreurs, les blessures et la fatigue.",
    goodReflex:
      "Adapter l’éclairage à la précision du travail et éviter les reflets gênants.",
  },
  {
    id: "noise-exposure",
    title: "Exposition au bruit",
    category: "auditory",
    level: "medium",
    shortDescription:
      "Certaines machines dépassent des niveaux sonores dangereux.",
    danger:
      "Une exposition prolongée peut entraîner une perte auditive progressive.",
    goodReflex:
      "Porter des protections auditives adaptées.",
  },
  {
    id: "ultrasound-exposure",
    title: "Exposition aux ultrasons",
    category: "ultrasound",
    level: "medium",
    shortDescription:
      "Les bains à ultrasons peuvent provoquer migraines et vertiges.",
    danger:
      "Les vibrations ultrasonores prolongées peuvent perturber l’équilibre et l’audition.",
    goodReflex:
      "Limiter l’exposition et utiliser des équipements capotés.",
  },
  {
    id: "laminoir-crush",
    title: "Écrasement au laminoir",
    category: "tool",
    level: "high",
    shortDescription:
      "Les éléments mobiles du laminoir peuvent entraîner les doigts.",
    danger:
      "Un contact accidentel peut provoquer un écrasement grave.",
    goodReflex:
      "Garder les mains éloignées des zones mobiles et utiliser les protections.",
  },
  {
    id: "flying-fragments",
    title: "Projection de fragments",
    category: "tool",
    level: "medium",
    shortDescription:
      "Les outils rotatifs peuvent projeter des particules à grande vitesse.",
    danger:
      "Les yeux et le visage sont particulièrement exposés.",
    goodReflex:
      "Toujours porter des lunettes de protection.",
  },
  {
    id: "sharp-tool-cut",
    title: "Coupure avec outil tranchant",
    category: "tool",
    level: "medium",
    shortDescription:
      "Les limes, cisailles et outils coupants peuvent blesser les mains.",
    danger:
      "Une coupure peut être profonde, contaminée ou gêner durablement la précision.",
    goodReflex:
      "Stabiliser la pièce, orienter l’outil hors du corps et ranger les outils après usage.",
  },
  {
    id: "polishing-wheel-catch",
    title: "Accrochage au tour de polissage",
    category: "tool",
    level: "high",
    shortDescription:
      "Une roue en rotation rapide peut happer une pièce ou accrocher un élément.",
    danger:
      "La pièce peut être projetée ou entraîner un geste dangereux vers la machine.",
    goodReflex:
      "Tenir correctement la pièce, utiliser les protections et éviter les vêtements flottants.",
  },
  {
    id: "machine-maintenance",
    title: "Machine mal entretenue",
    category: "tool",
    level: "high",
    shortDescription:
      "Une machine non vérifiée crée des risques mécaniques supplémentaires.",
    danger:
      "L’absence d’entretien peut entraîner blocage, projection, échauffement ou panne dangereuse.",
    goodReflex:
      "Respecter les consignes constructeur et signaler toute anomalie avant utilisation.",
  },
  {
    id: "repetitive-gestures",
    title: "Gestes répétitifs",
    category: "ergonomic",
    level: "medium",
    shortDescription:
      "Les gestes précis répétés fatiguent les articulations.",
    danger:
      "Des troubles musculosquelettiques peuvent apparaître progressivement.",
    goodReflex:
      "Alterner les tâches et faire des pauses régulières.",
  },
  {
    id: "awkward-posture",
    title: "Posture contrainte prolongée",
    category: "ergonomic",
    level: "medium",
    shortDescription:
      "Une position penchée prolongée fatigue le dos et la nuque.",
    danger:
      "Les douleurs chroniques diminuent précision et confort de travail.",
    goodReflex:
      "Adapter la hauteur du poste et utiliser un siège ergonomique.",
  },
  {
    id: "hand-arm-vibration",
    title: "Vibrations main-bras",
    category: "vibration",
    level: "medium",
    shortDescription:
      "Les machines vibrantes peuvent fatiguer les articulations et les nerfs.",
    danger:
      "Les vibrations répétées peuvent provoquer fourmillements, perte de dextérité et douleurs.",
    goodReflex:
      "Limiter la durée d’exposition, varier les tâches et utiliser du matériel adapté.",
  },
  {
    id: "damaged-cable",
    title: "Câble électrique défectueux",
    category: "electrical",
    level: "high",
    shortDescription:
      "Un câble endommagé peut provoquer électrisation ou incendie.",
    danger:
      "Les étincelles peuvent aussi enflammer des produits inflammables.",
    goodReflex:
      "Vérifier régulièrement l’état des installations électriques.",
  },
  {
    id: "defective-socket",
    title: "Prise électrique défectueuse",
    category: "electrical",
    level: "high",
    shortDescription:
      "Une prise abîmée peut créer échauffement, arc électrique ou électrocution.",
    danger:
      "Le risque augmente en présence de vapeurs inflammables ou d’installations métalliques.",
    goodReflex:
      "Ne pas utiliser la prise, signaler immédiatement et faire remplacer l’équipement.",
  },
  {
    id: "flammable-storage",
    title: "Stockage inflammable dangereux",
    category: "fire",
    level: "high",
    shortDescription:
      "Un mauvais stockage des solvants augmente fortement le risque d’incendie.",
    danger:
      "La proximité d’une source chaude peut provoquer un départ de feu rapide.",
    goodReflex:
      "Stocker les produits inflammables dans des armoires sécurisées.",
  },
  {
    id: "gas-torch-fire",
    title: "Incendie lié au chalumeau",
    category: "fire",
    level: "high",
    shortDescription:
      "Les opérations de soudage peuvent enflammer papiers, tissus ou solvants.",
    danger:
      "Une flamme ou une étincelle peut déclencher un incendie dans un atelier encombré.",
    goodReflex:
      "Éloigner les combustibles, couper la flamme et garder les moyens d’alerte accessibles.",
  },
  {
    id: "explosive-vapors",
    title: "Vapeurs inflammables explosives",
    category: "explosion",
    level: "high",
    shortDescription:
      "Certains solvants peuvent former une atmosphère explosive.",
    danger:
      "Une étincelle, un arc électrique ou une flamme peut déclencher une explosion.",
    goodReflex:
      "Ventiler, refermer les contenants et éloigner les sources d’allumage.",
  },
  {
    id: "chemical-incompatibility",
    title: "Produits incompatibles stockés ensemble",
    category: "storage",
    level: "high",
    shortDescription:
      "Certains produits réagissent dangereusement lorsqu’ils sont rapprochés ou mélangés.",
    danger:
      "Une fuite ou rupture d’emballage peut libérer gaz toxiques, chaleur ou projection.",
    goodReflex:
      "Séparer les incompatibles, utiliser bacs de rétention et armoires adaptées.",
  },
  {
    id: "leaking-container",
    title: "Fuite de contenant chimique",
    category: "storage",
    level: "medium",
    shortDescription:
      "Un bidon mal fermé ou fragilisé peut contaminer le stockage.",
    danger:
      "La fuite peut provoquer glissade, réaction chimique, exposition cutanée ou pollution.",
    goodReflex:
      "Contrôler régulièrement les contenants et utiliser une rétention adaptée.",
  },
  {
    id: "cluttered-floor",
    title: "Sol encombré",
    category: "circulation",
    level: "medium",
    shortDescription:
      "Un atelier encombré augmente les risques de chute.",
    danger:
      "Les déplacements deviennent dangereux dans les espaces réduits.",
    goodReflex:
      "Maintenir les zones de circulation dégagées.",
  },
  {
    id: "slippery-floor",
    title: "Sol glissant",
    category: "circulation",
    level: "medium",
    shortDescription:
      "Un produit répandu peut rendre le sol dangereux en quelques secondes.",
    danger:
      "Une chute près d’outils, de produits ou de surfaces chaudes peut aggraver l’accident.",
    goodReflex:
      "Éponger immédiatement, signaler la zone et nettoyer avec les moyens adaptés.",
  },
  {
    id: "precision-stress",
    title: "Stress de précision",
    category: "psychological",
    level: "medium",
    shortDescription:
      "Le travail minutieux génère une forte charge mentale.",
    danger:
      "Le stress prolongé réduit la concentration et augmente les erreurs.",
    goodReflex:
      "Prévoir des pauses et éviter les rythmes excessifs.",
  },
  {
    id: "aggression-risk",
    title: "Risque d’agression",
    category: "psychological",
    level: "high",
    shortDescription:
      "Les ateliers manipulant des objets précieux sont exposés aux agressions.",
    danger:
      "Les conséquences psychologiques peuvent être importantes même sans blessure physique.",
    goodReflex:
      "Respecter les procédures de sécurité et de contrôle d’accès.",
  },
  {
    id: "eating-in-workshop",
    title: "Manger dans l’atelier",
    category: "general",
    level: "medium",
    shortDescription:
      "Manger sur le poste augmente le risque d’ingestion de substances toxiques.",
    danger:
      "Des poussières ou résidus chimiques peuvent contaminer les mains, aliments ou surfaces.",
    goodReflex:
      "Ne pas manger dans l’atelier et se laver les mains avant toute pause.",
  },
  {
    id: "loose-clothing",
    title: "Vêtement ample ou cheveux détachés",
    category: "general",
    level: "high",
    shortDescription:
      "Un élément flottant peut être happé par une machine en mouvement.",
    danger:
      "L’accrochage peut provoquer entraînement, blessure ou perte de contrôle de l’outil.",
    goodReflex:
      "Attacher les cheveux, retirer les éléments flottants et porter une tenue ajustée.",
  },
];