import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  typescript: { ignoreBuildErrors: true },
  // next dev blocks /_next/* assets from other origins (403) when opened over a LAN IP
  // (e.g. 172.16.7.0:3001) -> React never hydrates and every menu does nothing.
  // Default to the dev machine LAN IP; override with NEXT_ALLOWED_DEV_ORIGINS (comma list).
  allowedDevOrigins: (process.env.NEXT_ALLOWED_DEV_ORIGINS ?? "localhost,127.0.0.1,172.16.7.0")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
};

export default nextConfig;
