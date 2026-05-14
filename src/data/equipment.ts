// src/data/equipment.ts
import type { EquipmentItem } from "../types/pedagogy";

export const equipmentItems: EquipmentItem[] = [
  {
    id: "safety-glasses-impact",
    name: "Lunettes anti-impact",
    purpose:
      "Protègent les yeux contre les projections métalliques, éclats, poussières et fragments d’outils.",
    whenToUse:
      "Sciage, perçage, polissage, émerisage, moteur suspendu, bocfil et machines rotatives.",
    commonMistake:
      "Les retirer pour une opération jugée rapide ou parce que la pièce semble petite.",
  },
  {
    id: "safety-glasses-side-shields",
    name: "Lunettes enveloppantes",
    purpose:
      "Protègent les yeux sur les côtés lorsque les projections peuvent venir de plusieurs directions.",
    whenToUse:
      "Travail au tour, polissage, meulage, émerisage ou manipulation proche d’autres postes actifs.",
    commonMistake:
      "Utiliser des lunettes simples sans protection latérale dans une zone à projections.",
  },
  {
    id: "safety-glasses-uv",
    name: "Lunettes anti-UV / soudure",
    purpose:
      "Filtrent certains rayonnements liés aux opérations de chauffe ou de soudure.",
    whenToUse:
      "Soudure, chauffe localisée, observation d’une zone lumineuse ou rayonnante.",
    commonMistake:
      "Confondre lunettes anti-impact et lunettes adaptées au rayonnement.",
  },
  {
    id: "face-shield",
    name: "Écran facial",
    purpose:
      "Protège l’ensemble du visage contre projections importantes, éclats, étincelles et produits chimiques.",
    whenToUse:
      "Meulage, découpe, manipulation de bains chimiques ou opérations générant des projections fortes.",
    commonMistake:
      "L’utiliser seul sans lunettes de sécurité lorsque le risque oculaire reste présent.",
  },
  {
    id: "cut-resistant-gloves",
    name: "Gants anti-coupure",
    purpose:
      "Protègent les mains contre lames, outils tranchants, bords métalliques et pièces coupantes.",
    whenToUse:
      "Manipulation de plaques, découpe, rangement d’outils ou contact avec bords métalliques.",
    commonMistake:
      "Les porter près d’une machine rotative pouvant happer le gant.",
  },
  {
    id: "thermal-gloves",
    name: "Gants thermiques",
    purpose:
      "Protègent contre la chaleur, les brûlures et la manipulation de pièces chaudes.",
    whenToUse:
      "Fonte, soudure, recuit, manipulation de pièces chauffées, support réfractaire ou métal chaud.",
    commonMistake:
      "Toucher une pièce à la main parce qu’elle ne rougit plus.",
  },
  {
    id: "nitrile-gloves",
    name: "Gants nitrile",
    purpose:
      "Protègent contre de nombreux produits chimiques, solvants légers et contaminations.",
    whenToUse:
      "Manipulation de produits chimiques, nettoyage, préparation ou transvasement contrôlé.",
    commonMistake:
      "Croire qu’un gant unique protège contre tous les produits.",
  },
  {
    id: "leather-gloves",
    name: "Gants cuir",
    purpose:
      "Protègent contre l’abrasion, certaines manipulations chaudes et les contacts mécaniques.",
    whenToUse:
      "Manipulation de pièces abrasives, chaudes ou d’éléments métalliques rugueux.",
    commonMistake:
      "Les utiliser pour des produits chimiques liquides alors qu’ils ne sont pas adaptés.",
  },
  {
    id: "ffp2-mask",
    name: "Masque FFP2",
    purpose:
      "Réduit l’inhalation de particules fines lors de certaines opérations poussiéreuses.",
    whenToUse:
      "Émerisage, polissage léger, nettoyage poussiéreux ou exposition ponctuelle à des particules.",
    commonMistake:
      "Le porter mal ajusté, ce qui réduit fortement son efficacité.",
  },
  {
    id: "ffp3-mask",
    name: "Masque FFP3",
    purpose:
      "Offre une protection renforcée contre les poussières fines et particules dangereuses.",
    whenToUse:
      "Poussières métalliques, silice, polissage intensif ou travaux exceptionnels à forte exposition.",
    commonMistake:
      "Le considérer comme un remplacement permanent de l’aspiration à la source.",
  },
  {
    id: "half-mask-cartridges",
    name: "Demi-masque à cartouches",
    purpose:
      "Protège contre certaines vapeurs, solvants ou contaminants selon les filtres installés.",
    whenToUse:
      "Manipulation de produits chimiques, nettoyage aux solvants ou exposition à des vapeurs identifiées.",
    commonMistake:
      "Utiliser une cartouche non adaptée au produit manipulé.",
  },
  {
    id: "full-face-mask",
    name: "Masque complet",
    purpose:
      "Protège les voies respiratoires et les yeux contre certaines vapeurs ou particules.",
    whenToUse:
      "Situations chimiques spécifiques nécessitant protection respiratoire et oculaire renforcée.",
    commonMistake:
      "Le sortir sans vérifier filtre, étanchéité et compatibilité produit.",
  },
  {
    id: "leather-apron",
    name: "Tablier cuir",
    purpose:
      "Protège le corps contre chaleur modérée, projections, salissures et abrasion.",
    whenToUse:
      "Soudure, manipulation de pièces chaudes, travail mécanique ou opérations salissantes.",
    commonMistake:
      "Le porter ouvert ou mal ajusté.",
  },
  {
    id: "fire-resistant-apron",
    name: "Tablier ignifugé",
    purpose:
      "Renforce la protection contre chaleur, étincelles et départs de flamme localisés.",
    whenToUse:
      "Fonte, soudure, chalumeau ou opérations proches d’une source thermique.",
    commonMistake:
      "Utiliser un tablier standard pour une opération à forte chaleur.",
  },
  {
    id: "work-coat",
    name: "Blouse ou vêtement ajusté",
    purpose:
      "Protège les vêtements personnels, limite l’accrochage et améliore l’hygiène de travail.",
    whenToUse:
      "Toute présence en atelier, particulièrement près des machines, produits ou poussières.",
    commonMistake:
      "Porter des manches flottantes, bijoux, cordons ou vêtements amples.",
  },
  {
    id: "safety-shoes",
    name: "Chaussures de sécurité",
    purpose:
      "Protègent contre chutes d’objets, perforations, glissades et projections de produits.",
    whenToUse:
      "Travail en atelier, manutention, zones chimiques, zones machine ou sols potentiellement glissants.",
    commonMistake:
      "Travailler en chaussures ouvertes ou semelles lisses.",
  },
  {
    id: "earplugs",
    name: "Bouchons d’oreilles",
    purpose:
      "Réduisent l’exposition au bruit prolongé.",
    whenToUse:
      "Polissage, compresseurs, moteurs, outils vibrants ou environnement bruyant.",
    commonMistake:
      "Les mettre seulement quand le bruit devient douloureux.",
  },
  {
    id: "ear-defenders",
    name: "Casque antibruit",
    purpose:
      "Protège l’audition lors d’expositions sonores plus fortes ou prolongées.",
    whenToUse:
      "Machines bruyantes, opérations répétées, ateliers partagés ou équipements vibrants.",
    commonMistake:
      "Le relever entre deux opérations alors que le bruit ambiant continue.",
  },
  {
    id: "hair-protection",
    name: "Protection des cheveux",
    purpose:
      "Empêche les cheveux d’être happés par une machine ou exposés à une flamme.",
    whenToUse:
      "Machines rotatives, chalumeau, polissage, perçage ou travail proche d’éléments mobiles.",
    commonMistake:
      "Attacher les cheveux trop lâchement.",
  },

  {
    id: "dust-extraction-system",
    name: "Aspiration des poussières",
    purpose:
      "Capture les particules produites par polissage, émerisage, meulage ou brossage.",
    whenToUse:
      "À chaque opération générant poussières métalliques, abrasives ou particules fines.",
    commonMistake:
      "Nettoyer après coup au lieu de capter les poussières dès leur émission.",
  },
  {
    id: "fume-hood",
    name: "Hotte aspirante",
    purpose:
      "Aspire fumées et vapeurs dangereuses avant leur diffusion dans l’atelier.",
    whenToUse:
      "Soudure, bains chimiques, décapage, dérochage ou nettoyage aux solvants.",
    commonMistake:
      "Travailler trop loin de la zone d’aspiration.",
  },
  {
    id: "articulated-extraction-arm",
    name: "Bras aspirant articulé",
    purpose:
      "Permet de positionner l’aspiration au plus près de la source de pollution.",
    whenToUse:
      "Postes mobiles, soudure localisée, polissage ponctuel ou émission directionnelle.",
    commonMistake:
      "Le laisser orienté trop haut ou trop loin du point d’émission.",
  },
  {
    id: "workshop-ventilation",
    name: "Ventilation générale",
    purpose:
      "Renouvelle l’air et limite l’accumulation de substances dangereuses.",
    whenToUse:
      "En continu dans l’atelier, en complément des captages locaux.",
    commonMistake:
      "Confondre ventilation générale et protection suffisante contre une émission forte.",
  },
  {
    id: "particle-filter",
    name: "Filtre à particules",
    purpose:
      "Retient poussières et contaminants issus des systèmes d’aspiration.",
    whenToUse:
      "Aspiration poussières, filtration d’air, polissage ou captage de particules.",
    commonMistake:
      "Oublier l’entretien ou le remplacement du filtre saturé.",
  },
  {
    id: "industrial-air-purifier",
    name: "Purificateur d’air industriel",
    purpose:
      "Réduit certaines particules et vapeurs dans l’air ambiant.",
    whenToUse:
      "En complément de la ventilation et de l’aspiration à la source.",
    commonMistake:
      "L’utiliser comme solution unique au lieu d’éliminer le risque à la source.",
  },

  {
    id: "powder-extinguisher",
    name: "Extincteur poudre",
    purpose:
      "Permet d’intervenir sur plusieurs types de départs de feu.",
    whenToUse:
      "Atelier contenant matériaux combustibles, gaz, solvants ou équipements variés.",
    commonMistake:
      "Le placer dans une zone inaccessible ou non signalée.",
  },
  {
    id: "co2-extinguisher",
    name: "Extincteur CO₂",
    purpose:
      "Particulièrement adapté aux feux d’origine électrique.",
    whenToUse:
      "Proximité de tableaux électriques, machines, moteurs ou équipements sous tension.",
    commonMistake:
      "L’utiliser sans connaître les consignes de distance et de manipulation.",
  },
  {
    id: "water-spray-extinguisher",
    name: "Extincteur eau pulvérisée",
    purpose:
      "Utile pour certains feux de matériaux solides selon consignes de sécurité.",
    whenToUse:
      "Zones où les matériaux combustibles solides sont présents.",
    commonMistake:
      "L’utiliser sur un risque électrique non maîtrisé.",
  },
  {
    id: "fire-blanket",
    name: "Couverture anti-feu",
    purpose:
      "Étouffe rapidement un petit départ de feu ou des vêtements enflammés.",
    whenToUse:
      "Petits feux localisés, proximité chalumeau, soudure ou poste chaud.",
    commonMistake:
      "La stocker trop loin de la zone à risque.",
  },
  {
    id: "smoke-detector",
    name: "Détecteur de fumée",
    purpose:
      "Détecte rapidement un début d’incendie.",
    whenToUse:
      "Locaux d’atelier, zones de stockage et espaces contenant des matières inflammables.",
    commonMistake:
      "Ne pas vérifier régulièrement son fonctionnement.",
  },
  {
    id: "gas-detector",
    name: "Détecteur de gaz",
    purpose:
      "Alerte en cas de fuite de gaz ou d’atmosphère dangereuse.",
    whenToUse:
      "Zones avec chalumeaux, bouteilles de gaz, stockage ou alimentation gaz.",
    commonMistake:
      "Penser que l’odeur suffit toujours à détecter une fuite.",
  },
  {
    id: "fire-alarm",
    name: "Alarme incendie",
    purpose:
      "Avertit rapidement les occupants en cas d’incendie.",
    whenToUse:
      "Équipement permanent de sécurité collective dans les locaux.",
    commonMistake:
      "Ne pas connaître le signal ou la procédure associée.",
  },
  {
    id: "fireproof-cabinet",
    name: "Armoire anti-feu",
    purpose:
      "Stocke les produits inflammables en réduisant le risque de propagation.",
    whenToUse:
      "Solvants, produits inflammables, contenants volatils ou produits sensibles à la chaleur.",
    commonMistake:
      "Laisser les produits inflammables sur l’établi après usage.",
  },

  {
    id: "torch",
    name: "Chalumeau",
    purpose:
      "Permet les opérations de chauffe et de soudure.",
    whenToUse:
      "Soudure, recuit, chauffe localisée ou préparation thermique.",
    commonMistake:
      "Laisser la flamme active sans surveillance ou près de produits inflammables.",
  },
  {
    id: "refractory-support",
    name: "Support réfractaire",
    purpose:
      "Offre une surface résistante à la chaleur pour les opérations thermiques.",
    whenToUse:
      "Soudure, chauffe, recuit ou pose de pièces chaudes.",
    commonMistake:
      "Poser une pièce chaude sur une surface non prévue.",
  },
  {
    id: "heat-tweezers",
    name: "Pinces de manipulation",
    purpose:
      "Permettent de saisir les objets chauds sans contact direct.",
    whenToUse:
      "Après soudure, chauffe, fonte ou sortie d’une pièce chaude.",
    commonMistake:
      "Tester la température avec les doigts.",
  },
  {
    id: "flame-guard",
    name: "Pare-flamme",
    purpose:
      "Limite la propagation de la chaleur ou de la flamme vers les zones sensibles.",
    whenToUse:
      "Soudure proche d’autres éléments, postes partagés ou matériaux combustibles.",
    commonMistake:
      "Travailler sans isoler la zone chaude.",
  },
  {
    id: "gas-regulator",
    name: "Soupapes et détendeurs de gaz",
    purpose:
      "Sécurisent l’utilisation des bouteilles et circuits de gaz.",
    whenToUse:
      "Toute installation de chalumeau ou alimentation gaz.",
    commonMistake:
      "Utiliser un montage sans contrôle d’étanchéité ou de pression.",
  },
  {
    id: "gas-bottle-storage",
    name: "Stockage sécurisé des bouteilles de gaz",
    purpose:
      "Stabilise les bouteilles, les ventile et les éloigne des sources de chaleur.",
    whenToUse:
      "Stockage gaz, atelier de soudure ou réserve technique.",
    commonMistake:
      "Laisser une bouteille instable ou exposée à la chaleur.",
  },

  {
    id: "first-aid-kit",
    name: "Trousse de secours",
    purpose:
      "Regroupe compresses, pansements, désinfectant, gants, bandes et ciseaux.",
    whenToUse:
      "Blessures légères, coupures, premiers gestes avant prise en charge adaptée.",
    commonMistake:
      "Ne pas la réapprovisionner après usage.",
  },
  {
    id: "eye-wash-bottle",
    name: "Rince-œil",
    purpose:
      "Permet un rinçage rapide après projection dans l’œil.",
    whenToUse:
      "Projection chimique, poussière, particule ou irritation oculaire.",
    commonMistake:
      "Chercher le matériel après l’accident au lieu de le rendre visible et accessible.",
  },
  {
    id: "eye-wash-station",
    name: "Douche oculaire",
    purpose:
      "Assure un rinçage prolongé des yeux en cas de projection.",
    whenToUse:
      "Zones chimiques, décapage, dérochage, bains ou manipulation de produits corrosifs.",
    commonMistake:
      "La placer trop loin des zones de manipulation chimique.",
  },
  {
    id: "safety-shower",
    name: "Douche de sécurité",
    purpose:
      "Permet une décontamination rapide du corps.",
    whenToUse:
      "Projection chimique importante, contamination corporelle ou accident de bain.",
    commonMistake:
      "Encombrer son accès.",
  },
  {
    id: "defibrillator",
    name: "Défibrillateur",
    purpose:
      "Permet une intervention en cas d’arrêt cardiaque dans certains établissements.",
    whenToUse:
      "Urgence vitale, selon formation et procédure d’établissement.",
    commonMistake:
      "Ne pas signaler clairement son emplacement.",
  },
  {
    id: "emergency-numbers",
    name: "Affichage des numéros d’urgence",
    purpose:
      "Donne accès immédiat aux contacts pompiers, SAMU ou centre antipoison.",
    whenToUse:
      "En permanence dans l’atelier, près des zones de risque et des téléphones.",
    commonMistake:
      "Afficher des informations incomplètes ou obsolètes.",
  },

  {
    id: "machine-guard",
    name: "Carter de protection",
    purpose:
      "Empêche le contact avec les parties dangereuses d’une machine.",
    whenToUse:
      "Machines rotatives, disques, outils coupants, zones d’entraînement ou de projection.",
    commonMistake:
      "Retirer le carter pour gagner du temps.",
  },
  {
    id: "emergency-stop",
    name: "Arrêt d’urgence",
    purpose:
      "Permet l’arrêt immédiat d’une machine en situation dangereuse.",
    whenToUse:
      "Machines motorisées, équipements rotatifs, laminoirs, systèmes de coupe.",
    commonMistake:
      "Ne pas vérifier qu’il est accessible et identifiable.",
  },
  {
    id: "secured-switch",
    name: "Interrupteur sécurisé",
    purpose:
      "Limite les démarrages accidentels.",
    whenToUse:
      "Machines électriques, postes de coupe, polissage ou outils fixes.",
    commonMistake:
      "Laisser une machine prête à démarrer sans contrôle.",
  },
  {
    id: "rotating-tool-protection",
    name: "Protection des disques rotatifs",
    purpose:
      "Réduit les projections et limite l’accès aux parties dangereuses.",
    whenToUse:
      "Meulage, polissage, découpe, disques ou roues en rotation.",
    commonMistake:
      "Travailler avec un disque exposé ou mal protégé.",
  },
  {
    id: "secured-work-light",
    name: "Éclairage sécurisé du poste",
    purpose:
      "Améliore la précision et réduit les erreurs de manipulation.",
    whenToUse:
      "Travaux fins, sertissage, polissage, inspection ou zones d’ombre.",
    commonMistake:
      "Travailler avec un reflet gênant ou une lumière insuffisante.",
  },
  {
    id: "anti-slip-mat",
    name: "Tapis antidérapant",
    purpose:
      "Réduit les risques de chute et stabilise la position au poste.",
    whenToUse:
      "Zones debout, passages, postes humides ou zones de manipulation.",
    commonMistake:
      "Laisser le tapis se déplacer, se relever ou s’encrasser.",
  },

  {
    id: "chemical-storage-cabinet",
    name: "Armoire chimique",
    purpose:
      "Stocke les produits dangereux, acides, solvants, décapants ou inflammables.",
    whenToUse:
      "Stockage permanent ou temporaire des produits chimiques en atelier.",
    commonMistake:
      "Mélanger des produits incompatibles dans la même zone.",
  },
  {
    id: "retention-tray",
    name: "Bac de rétention",
    purpose:
      "Retient les fuites ou déversements de produits liquides.",
    whenToUse:
      "Sous contenants chimiques, bains, bidons, zones de transvasement ou stockage.",
    commonMistake:
      "Stocker un produit liquide sans rétention adaptée.",
  },
  {
    id: "product-labeling",
    name: "Étiquetage des produits",
    purpose:
      "Permet d’identifier rapidement le contenu, les dangers et les précautions.",
    whenToUse:
      "Tous les produits chimiques, contenants secondaires, bains et flacons.",
    commonMistake:
      "Réutiliser un flacon sans étiquette claire.",
  },
  {
    id: "secure-tool-storage",
    name: "Rangement sécurisé des outils",
    purpose:
      "Limite coupures, chutes, pertes, désordre et gestes dangereux.",
    whenToUse:
      "Fin de poste, changement d’opération, stockage d’outils coupants ou lourds.",
    commonMistake:
      "Laisser des outils au bord de l’établi.",
  },
  {
    id: "hazardous-waste-collector",
    name: "Collecteur de déchets dangereux",
    purpose:
      "Sépare déchets chimiques, chiffons souillés, poussières métalliques et résidus.",
    whenToUse:
      "Nettoyage, remplacement de consommables, collecte de poussières ou déchets contaminés.",
    commonMistake:
      "Mélanger déchets ordinaires et déchets dangereux.",
  },

  {
    id: "safety-posters",
    name: "Affiches de sécurité",
    purpose:
      "Rappellent les obligations : lunettes, masque, danger électrique, produits inflammables.",
    whenToUse:
      "Entrée de l’atelier, postes à risque, zones chimiques ou machines.",
    commonMistake:
      "Afficher trop d’informations illisibles ou non actualisées.",
  },
  {
    id: "evacuation-plan",
    name: "Plan d’évacuation",
    purpose:
      "Facilite l’évacuation rapide en cas d’incendie ou d’urgence.",
    whenToUse:
      "Locaux d’atelier, zones de circulation et points visibles.",
    commonMistake:
      "Le placer dans une zone peu visible.",
  },
  {
    id: "floor-marking",
    name: "Marquage au sol",
    purpose:
      "Délimite zones dangereuses, circulations, sorties et espaces de stockage.",
    whenToUse:
      "Atelier dense, zones machines, passages, stockage ou sorties de secours.",
    commonMistake:
      "Laisser le marquage s’effacer ou être masqué.",
  },
  {
    id: "safety-data-sheets",
    name: "Fiches de données de sécurité",
    purpose:
      "Indiquent les dangers, précautions, incompatibilités et gestes d’urgence des produits.",
    whenToUse:
      "Pour chaque produit chimique utilisé ou stocké.",
    commonMistake:
      "Manipuler un produit sans connaître sa fiche de sécurité.",
  },
  {
    id: "safety-instructions",
    name: "Consignes de sécurité affichées",
    purpose:
      "Rendent visibles les procédures incendie, gestes d’urgence et règles machines.",
    whenToUse:
      "Zones machines, chimiques, soudure, stockage et circulation.",
    commonMistake:
      "Ne pas relier l’affichage à une formation réelle.",
  },

  {
    id: "secure-ultrasonic-bath",
    name: "Bac à ultrasons sécurisé",
    purpose:
      "Limite projections, bruit ultrasonore et exposition aux produits utilisés dans le bain.",
    whenToUse:
      "Nettoyage aux ultrasons, dégraissage ou traitement de petites pièces.",
    commonMistake:
      "Faire fonctionner le bac ouvert ou manipuler le bain sans protection.",
  },
  {
    id: "casting-machine",
    name: "Machine de fonte",
    purpose:
      "Permet la fusion du métal dans des conditions contrôlées.",
    whenToUse:
      "Fonte, préparation d’alliages ou opérations impliquant métal en fusion.",
    commonMistake:
      "Sous-estimer les projections et la chaleur résiduelle.",
  },
  {
    id: "casting-centrifuge",
    name: "Centrifugeuse de fonte",
    purpose:
      "Utilise un mouvement rapide pour projeter le métal dans le moule.",
    whenToUse:
      "Opérations de fonte nécessitant centrifugation.",
    commonMistake:
      "Travailler sans protection contre projection et mouvement rapide.",
  },
  {
    id: "sandblasting-cabinet",
    name: "Cabine de sablage",
    purpose:
      "Confine les projections de particules et poussières abrasives.",
    whenToUse:
      "Sablage, préparation de surface ou nettoyage par projection.",
    commonMistake:
      "Utiliser un système non fermé ou mal aspiré.",
  },
  {
    id: "chemical-pickling-bath",
    name: "Bac de décapage chimique",
    purpose:
      "Permet le traitement chimique des pièces tout en contrôlant projections et vapeurs.",
    whenToUse:
      "Décapage, dérochage, nettoyage chimique ou préparation de surface.",
    commonMistake:
      "Manipuler sans lunettes, gants adaptés et ventilation.",
  },
];