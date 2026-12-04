/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Guide umbenannt: „KI-Nachtschicht“ heißt jetzt „Agenten, die nie schlafen“.
      { source: "/de/guides/ki-nachtschicht", destination: "/de/guides/agenten-die-nie-schlafen", permanent: true },
    ];
  },
};

module.exports = nextConfig;
