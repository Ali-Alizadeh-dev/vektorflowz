const { createHash } = require("node:crypto");
const { existsSync, readdirSync, readFileSync } = require("node:fs");
const { join } = require("node:path");

// Kennung aus dem Inhalt aller Avatar-Bilder: neue Bilder, neue Adresse, sonst zeigt der Browser bis zu 30 Tage die alten
function figurenStand() {
  const ordner = join(__dirname, "public/figuren");
  if (!existsSync(ordner)) return "0"; // nur beim Bauen nötig
  const summe = createHash("sha256");
  for (const datei of readdirSync(ordner, { recursive: true }).filter((d) => d.endsWith(".webp")).sort()) summe.update(datei).update(readFileSync(join(ordner, datei)));
  return summe.digest("hex").slice(0, 8);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: { FIGUREN_STAND: figurenStand() },
  async headers() {
    // Bilder der Avatare (components/site/AgentFigure.tsx): einmal laden, dann aus dem Browser-Speicher
    return [{ source: "/figuren/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] }];
  },
  async redirects() {
    return [
      // Guide umbenannt: „KI-Nachtschicht“ heißt jetzt „Agenten, die nie schlafen“.
      // Guides gibt es nur auf Deutsch und nicht in der Navigation: /guides geht mit jeder Browsersprache
      { source: "/guides", destination: "/de/guides", permanent: false },
      { source: "/de/guides/ki-nachtschicht", destination: "/de/guides/agenten-die-nie-schlafen", permanent: true },
      // Startseite ist seit 19.12.2026 das Produkt. Frühere Produktseite /solvo-os und frühere Seite /enterprise führen dorthin.
      { source: "/:locale(de|en)/solvo-os", destination: "/:locale", permanent: true },
      { source: "/:locale(de|en)/enterprise", destination: "/:locale", permanent: true },
    ];
  },
};

module.exports = nextConfig;
