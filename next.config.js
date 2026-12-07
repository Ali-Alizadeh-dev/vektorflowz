/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Guide umbenannt: „KI-Nachtschicht“ heißt jetzt „Agenten, die nie schlafen“.
      { source: "/de/guides/ki-nachtschicht", destination: "/de/guides/agenten-die-nie-schlafen", permanent: true },
      // Startseite ist jetzt die Agentur (07.12.2026), die frühere Seite /enterprise gibt es nicht mehr.
      { source: "/:locale(de|en)/enterprise", destination: "/:locale", permanent: true },
    ];
  },
};

module.exports = nextConfig;
