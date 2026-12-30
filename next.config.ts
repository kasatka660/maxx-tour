import type { NextConfig } from "next";

// Deliberately minimal. Every page in this site is static and gets prerendered
// at build time; the only server code is the /api/consultation route handler,
// so the app runs unchanged on Vercel, Netlify, Cloudflare or a plain VPS.
const nextConfig: NextConfig = {
  basePath: "",
  // Dev-only: lets `next dev` serve the site as maxxtour.by (via /etc/hosts) so
  // the domain-locked Tourvisor widget can be tested locally. No effect on builds.
  allowedDevOrigins: ["maxxtour.by"],
};

export default nextConfig;
