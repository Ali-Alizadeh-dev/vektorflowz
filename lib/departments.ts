/**
 * Die acht Abteilungen auf dem Baum. Reihenfolge = Reihenfolge im Canvas,
 * in den Tabs und im Abteilungs-Rad. Namen kommen aus den Wörterbüchern
 * (messages/*), Figur und Farbe aus components/site/AgentFigure.tsx.
 */
export const DEPARTMENTS = [
  // teams = Anzahl Skills pro Team (Fächer im Baum; passt zu den Wörterbüchern)
  { id: "sales", icon: "Target", teams: [4, 5, 4, 3] },
  { id: "marketing", icon: "Megaphone", teams: [5, 4, 3, 2] },
  { id: "service", icon: "Headphones", teams: [5, 4, 3, 2] },
  { id: "operations", icon: "Workflow", teams: [4, 4, 3, 4] },
  { id: "finance", icon: "Wallet", teams: [4, 3, 4, 2] },
  { id: "admin", icon: "FileText", teams: [4, 3, 3, 2] },
  { id: "people", icon: "Users", teams: [3, 3, 2, 2] },
  { id: "insights", icon: "TrendingUp", teams: [3, 3, 3, 2] },
] as const;

export type DeptId = (typeof DEPARTMENTS)[number]["id"];
