import {
  siClaude, siGmail, siGmx, siGooglecalendar, siGoogledrive, siGooglegemini, siHubspot, siIonos,
  siMiro, siNotion, siOpenai, siPaypal, siSlack, siStripe, siTodoist, siWebdotde, siWix,
} from "simple-icons";

type SimpleIcon = { title: string; hex: string; path: string };

export type ToolCategory = "mail" | "meetings" | "docs" | "projects" | "sales" | "marketing" | "chat";

export type Tool = {
  id: string;
  name: string;
  cat: ToolCategory;
  /** Offizielles Logo (simple-icons, CC0) … */
  icon?: SimpleIcon;
  /** … oder ein Kürzel, wenn es kein freies Logo gibt. */
  mono?: { text: string; color: string };
  /** In Solvomind vorbereitet, aber noch nicht verbindbar. Nur im Integrations-Raster und dort mit „Geplant“ zeigen. */
  planned?: boolean;
};

const t = (id: string, cat: ToolCategory, icon: SimpleIcon): Tool => ({
  id, cat, icon, name: icon.title,
});
const m = (id: string, name: string, cat: ToolCategory, text: string, color: string): Tool => ({
  id, name, cat, mono: { text, color },
});

/**
 * Nur Apps, die Solvomind wirklich anbietet. Quelle: solveOS
 * backend/src/solveos_backend/core/connectors/catalog.py, `APPS` ohne `UNLISTED` (Stand 19.12.2026).
 * Apps, deren feste Anmeldung dort noch fehlt (`SIGNIN`: Google, Slack, HubSpot), stehen hier als `planned`.
 */
export const TOOLS: Tool[] = [
  t("gmail", "mail", siGmail),
  { ...t("ionos", "mail", siIonos), name: "IONOS" },
  m("strato", "STRATO", "mail", "S", "#F07D00"),
  t("gmx", "mail", siGmx),
  t("webde", "mail", siWebdotde),
  m("imap", "IMAP", "mail", "@", "#5B6472"),
  m("fireflies", "Fireflies", "meetings", "ff", "#7B3FE4"),
  t("notion", "docs", siNotion),
  t("miro", "docs", siMiro),
  m("monday", "monday.com", "projects", "m", "#E5325B"),
  t("todoist", "projects", siTodoist),
  t("stripe", "sales", siStripe),
  t("paypal", "sales", siPaypal),
  m("linkedin", "LinkedIn", "marketing", "in", "#0A66C2"),
  t("wix", "marketing", siWix),
  { ...t("googlecalendar", "meetings", siGooglecalendar), planned: true },
  { ...t("googledrive", "docs", siGoogledrive), planned: true },
  { ...t("hubspot", "sales", siHubspot), planned: true },
  { ...t("slack", "chat", siSlack), planned: true },
];

/** KI-Logos: Claude für die KI von Solvomind, die anderen nur für „Ohne Solvomind“ im Vergleich. */
const MODELS: Tool[] = [
  { id: "claude", name: "Claude", cat: "docs", icon: siClaude },
  { id: "openai", name: "ChatGPT", cat: "docs", icon: siOpenai },
  { id: "gemini", name: "Gemini", cat: "docs", icon: siGooglegemini },
];

const byId = new Map([...TOOLS, ...MODELS].map((x) => [x.id, x]));

export function tool(id: string): Tool {
  const found = byId.get(id);
  if (!found) throw new Error(`Unbekanntes Tool: ${id}`);
  return found;
}

/** Sehr dunkle Markenfarben würden auf Charcoal verschwinden → hell zeichnen. */
export function logoColor(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.28 ? "#E8ECEF" : `#${hex}`;
}
