import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Cookies used to have their own page
  redirects: async () => [
    { source: "/cookies", destination: "/privacy-policy", permanent: true },
    { source: "/cs/cookies", destination: "/cs/privacy-policy", permanent: true },
  ],
};

export default nextConfig;
