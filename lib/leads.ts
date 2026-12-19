/**
 * Lead-Erfassung für die Guides.
 * Die Website leitet Anmeldungen über /api/leads/… an den Lead-Dienst auf dem
 * VPS weiter (Ordner leads-service/). Dort liegen die Daten, dort werden die
 * Bestätigungsmails verschickt.
 */

/**
 * Text der Einwilligung unter dem Formular. Wird bei jeder Anmeldung
 * mitgespeichert, damit nachweisbar ist, worin eingewilligt wurde.
 * Bei inhaltlichen Änderungen die Version am Anfang hochzählen.
 */
export const CONSENT_TEXT =
  "[v3] Ab und zu schicken wir Ihnen dazu Praxis-Tipps zu KI-Automatisierung. Abmeldung jederzeit mit einem Klick.";

/** Sichtbarer Teil des Einwilligungstexts (ohne Versionskennung). */
export const CONSENT_LABEL = CONSENT_TEXT.replace(/^\[v\d+\]\s*/, "");

/** localStorage-Schlüssel: einmal angemeldet = alle Guides frei. */
export const UNLOCK_KEY = "solvomind-guides-unlocked";

/** Antwortmöglichkeiten für die freiwillige Frage nach der Anmeldung. */
export const INTEREST_OPTIONS = [
  "Belege & Buchhaltung",
  "E-Mails & Kundenanfragen",
  "Angebote & Dokumente",
  "Daten zwischen Tools übertragen",
  "Weiß ich noch nicht",
];

/** Slug der Warteliste im Lead-Dienst (steht dort in der Spalte „guides“). */
export const WAITLIST = "warteliste";

/**
 * Einwilligung für die Warteliste von Solvomind, je Sprache. Wird mitgespeichert
 * wie CONSENT_TEXT; bei inhaltlichen Änderungen die Version hochzählen.
 */
export const WAITLIST_CONSENT = {
  de: "[w2] Ja, sagen Sie mir per E-Mail Bescheid, sobald ich Solvomind nutzen kann. Dafür speichert Solvomind meine E-Mail-Adresse und, falls angegeben, den Firmennamen. Abmeldung jederzeit mit einem Klick.",
  en: "[w2] Yes, let me know by email as soon as I can use Solvomind. For this, Solvomind stores my email address and, if given, my company name. Unsubscribe any time with one click.",
} as const;

/** Sichtbarer Teil der Einwilligung (ohne Versionskennung). */
export const waitlistConsentLabel = (locale: "de" | "en") => WAITLIST_CONSENT[locale].replace(/^\[w\d+\]\s*/, "");
