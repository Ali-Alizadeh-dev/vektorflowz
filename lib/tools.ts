import {
  siAirtable, siAsana, siBox, siBrevo, siCalendly, siCanva, siClaude, siClickup, siConfluence, siDeepl, siDropbox,
  siFacebook, siFigma, siGithub, siGmail, siGmx, siGooglecalendar, siGoogledrive, siGooglegemini, siGooglemeet,
  siGooglesheets, siHubspot, siInstagram, siIntercom, siIonos, siJira, siMailchimp, siMiro, siNotion, siOdoo, siOpenai,
  siPaypal, siPersonio, siSalesforce, siSap, siShopify, siSlack, siStripe, siTodoist, siTrello, siTypeform, siWebdotde,
  siWhatsapp, siWix, siWoocommerce, siWordpress, siZendesk, siZoom,
} from "simple-icons";
import { MICROSOFT } from "./microsoftLogos";

/** vb: viewBox, sonst 24 × 24 */
type Icon = { title: string; hex: string; path: string; vb?: string };

export type Tool = {
  id: string;
  name: string;
  /** Logo (simple-icons, CC0, oder microsoftLogos.ts) … */
  icon?: Icon;
  /** … mehrfarbig … */
  parts?: { d: string; fill: string }[];
  /** … oder ein Kürzel, wenn es kein freies Logo gibt. */
  mono?: { text: string; color: string };
  /** Schriftzug statt Zeichen: in der App-Wand größer zeigen */
  wide?: boolean;
};

const t = (id: string, icon: Icon, name = icon.title): Tool => ({ id, icon, name });
const m = (id: string, name: string, text: string, color: string): Tool => ({ id, name, mono: { text, color } });

/**
 * App-Wand und Logos der Demos. Nur Apps, für die es einen Weg in Solvomind gibt: Katalog der App (solveOS
 * core/connectors/catalog.py) oder „Eigene App verbinden“ mit dem Zapier-Anschluss (mcp.zapier.com, über 10.000 Apps).
 * Vor dem Ergänzen prüfen: zapier.com/apps/<app>/integrations (Stand 29.12.2026; DATEV gibt es dort nicht).
 * Reihenfolge = Reihenfolge auf der Seite, das Handy zeigt nur die ersten 28.
 */
export const TOOLS: Tool[] = [
  { id: "microsoft365", name: "Microsoft 365", parts: MICROSOFT.squares },
  t("outlook", MICROSOFT.outlook),
  t("teams", MICROSOFT.teams),
  t("gmail", siGmail),
  t("excel", MICROSOFT.excel),
  t("word", MICROSOFT.word),
  t("googlecalendar", siGooglecalendar),
  t("slack", siSlack),
  m("sharepoint", "SharePoint", "S", "#038387"),
  t("onedrive", MICROSOFT.onedrive),

  t("whatsapp", siWhatsapp),
  m("lexware", "Lexware Office", "L", "#E4002B"),
  m("sevdesk", "sevdesk", "sd", "#F0533A"),
  t("salesforce", siSalesforce),
  t("hubspot", siHubspot),
  { ...t("zoom", siZoom), wide: true },
  t("googledrive", siGoogledrive),
  t("personio", siPersonio),
  t("notion", siNotion),
  { ...t("sap", siSap, "SAP Business One"), wide: true },

  t("trello", siTrello),
  t("asana", siAsana),
  m("monday", "monday.com", "m", "#E5325B"),
  t("jira", siJira),
  m("linkedin", "LinkedIn", "in", "#0A66C2"),
  t("instagram", siInstagram),
  t("shopify", siShopify),
  t("stripe", siStripe),
  t("paypal", siPaypal),
  t("dropbox", siDropbox),

  t("clickup", siClickup, "ClickUp"),
  t("confluence", siConfluence),
  t("todoist", siTodoist),
  t("miro", siMiro),
  m("docusign", "Docusign", "D", "#4C00FF"),
  t("wordpress", siWordpress),
  { ...t("wix", siWix), wide: true },
  { ...t("woocommerce", siWoocommerce), wide: true },
  t("mailchimp", siMailchimp, "Mailchimp"),
  t("zendesk", siZendesk),

  { ...t("ionos", siIonos, "IONOS"), wide: true },
  m("strato", "STRATO", "S", "#F07D00"),
  { ...t("gmx", siGmx), wide: true },
  t("webde", siWebdotde),
  t("googlesheets", siGooglesheets),
  t("googlemeet", siGooglemeet),
  t("calendly", siCalendly),
  t("facebook", siFacebook),
  t("canva", siCanva),
  m("pipedrive", "Pipedrive", "p", "#017737"),

  t("airtable", siAirtable),
  t("figma", siFigma),
  t("intercom", siIntercom),
  t("brevo", siBrevo),
  m("fireflies", "Fireflies", "ff", "#7B3FE4"),
  { ...t("odoo", siOdoo), wide: true },
  { ...t("typeform", siTypeform), wide: true },
  t("deepl", siDeepl),
  { ...t("box", siBox), wide: true },
  t("github", siGithub),
];

/** KI-Logos: Claude für die KI von Solvomind, die anderen nur für „Ohne Solvomind“ im Vergleich. */
const MODELS: Tool[] = [
  t("claude", siClaude, "Claude"),
  t("openai", siOpenai, "ChatGPT"),
  t("gemini", siGooglegemini, "Gemini"),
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
  if (lum < 0.28) return "#E8ECEF";
  // Dunkles Blau (Jira, Trello, Zoom, Dropbox) etwas aufhellen
  if (lum < 0.36) return `rgb(${[r, g, b].map((v) => Math.round(v + (255 - v) * 0.24)).join(",")})`;
  return `#${hex}`;
}
