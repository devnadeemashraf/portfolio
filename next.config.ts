import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  allowedDevOrigins: ["192.168.1.4"],
  // Keystatic reads content/ from disk, which Next.js cannot see. Without this, the deployed server
  // has no content: missing pages return 500 instead of 404, and the daily refresh fails.
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  async redirects() {
    return [
      {
        source: "/resume",
        destination: "/resume/Nadeem_Ashraf_Resume.pdf",
        permanent: false,
      },
      {
        // The two PDFs that were public before December 2026.
        source: "/resume/:old(Nadeem_Ashraf_(?:FDE|SDE)_Master\\.pdf)",
        destination: "/resume/Nadeem_Ashraf_Resume.pdf",
        permanent: false,
      },
      {
        source: "/projects/h-h",
        destination: "/projects/project-atrium",
        permanent: true,
      },
      {
        source: "/work/:slug",
        destination: "/projects/:slug",
        permanent: true,
      },
      {
        source: "/open-source/slayply",
        destination: "/projects/slayply",
        permanent: true,
      },
    ];
  },
};
export default config;
