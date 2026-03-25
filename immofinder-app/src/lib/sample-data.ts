import { PropertyAnalysis } from "@/lib/types";

export const properties: PropertyAnalysis[] = [
  {
    id: "chd-t4-62",
    title: "T4 62m2 vendu loué",
    city: "Châteaudun",
    neighborhood: "Liberté - Martineaux",
    price: 49000,
    surface: 62.4,
    pricePerSqm: 785,
    dpe: "D",
    grossYield: 13.5,
    netYield: 8.4,
    netNetYield: 7.4,
    coproChargesMonthly: 65,
    verdict: "GO CONDITIONNEL",
    targetPrice: "45 000 EUR",
    redFlags: [
      "Charges brutes élevées à vérifier dans le détail récupérable/non récupérable",
      "Immeuble ancien (1968 probable)",
      "Contrôler PV AG et travaux votés"
    ]
  },
  {
    id: "chd-lot-2",
    title: "Lot de 2 appartements 100m2",
    city: "Châteaudun",
    neighborhood: "Liberté - Martineaux",
    price: 79000,
    surface: 100.33,
    pricePerSqm: 787,
    dpe: "E",
    grossYield: 13.1,
    netYield: 5.4,
    netNetYield: 4.2,
    coproChargesMonthly: 327,
    verdict: "DISCUTABLE",
    targetPrice: "65 000 - 70 000 EUR",
    redFlags: [
      "Charges copro très élevées",
      "Un lot vacant = risque de trésorerie",
      "DPE E avec risque de travaux futurs"
    ]
  },
  {
    id: "chr-t2-47",
    title: "T2 47m2",
    city: "Chartres",
    neighborhood: "La Madeleine",
    price: 85000,
    surface: 47,
    pricePerSqm: 1809,
    dpe: "D",
    grossYield: 7.5,
    netYield: 4.7,
    netNetYield: 3.9,
    coproChargesMonthly: 92,
    verdict: "DISCUTABLE",
    targetPrice: "72 000 - 75 000 EUR",
    redFlags: [
      "Prix/m2 au-dessus du marché local",
      "Rendement net insuffisant au prix affiché",
      "Quartier à surveiller sur le risque impayé"
    ]
  },
  {
    id: "chr-studio-lmnp",
    title: "Studio 28m2 LMNP résidence services",
    city: "Chartres",
    neighborhood: "La Madeleine",
    price: 49800,
    surface: 27.59,
    pricePerSqm: 1805,
    dpe: "C",
    grossYield: 9.1,
    netYield: 0,
    netNetYield: 0,
    coproChargesMonthly: 78,
    verdict: "NO GO",
    targetPrice: "N/A",
    redFlags: [
      "Bail commercial : faible maîtrise opérationnelle",
      "Dépendance exploitant",
      "Liquidité de revente plus faible"
    ]
  }
];
