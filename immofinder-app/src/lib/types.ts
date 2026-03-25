export type Verdict = "GO" | "GO CONDITIONNEL" | "DISCUTABLE" | "NO GO";

export interface PropertyAnalysis {
  id: string;
  title: string;
  city: "Chartres" | "Châteaudun";
  neighborhood: string;
  price: number;
  surface: number;
  pricePerSqm: number;
  dpe: string;
  grossYield: number;
  netYield: number;
  netNetYield: number;
  coproChargesMonthly: number;
  verdict: Verdict;
  targetPrice: string;
  redFlags: string[];
}
