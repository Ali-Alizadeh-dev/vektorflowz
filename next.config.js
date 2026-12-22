/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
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
