#!/usr/bin/env node
/**
 * Build App-First static site for https://intelbriefs.com
 * Output: frontend/dist-briefcase-site/
 */

import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FE_DIR = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(FE_DIR, "..");
const OUT_DIR = path.join(FE_DIR, "dist-briefcase-site");

const pkg = JSON.parse(readFileSync(path.join(FE_DIR, "package.json"), "utf8"));
let appVersion = pkg.name === "credenza-frontend" ? "v1.2.0" : `v${pkg.version || "1.2.0"}`;
try {
  const tag = execSync("git describe --tags --abbrev=0", {
    cwd: REPO_ROOT,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
  if (tag && pkg.name !== "credenza-frontend") {
    appVersion = tag;
  }
} catch {
  // fall back to package.json version
}

rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });

console.log(`[build-briefcase-site] Building App-First IntelBriefs (${appVersion}) at /...`);
execSync("npx tsc && npx vite build --config vite.briefcase.demo.config.ts", {
  cwd: FE_DIR,
  stdio: "inherit",
  env: {
    ...process.env,
    VITE_DEMO_BASE: "/",
    VITE_DEMO_OUT_DIR: "dist-briefcase-site",
  },
});

const screenshotCandidates = [
  path.join(REPO_ROOT, "docs", "screenshots", "briefcase"),
  path.join(REPO_ROOT, "docs", "screenshots"),
];
const screenshotsSrc = screenshotCandidates.find((d) =>
  existsSync(path.join(d, "01-briefcase-map.png"))
);
if (screenshotsSrc) {
  cpSync(path.join(screenshotsSrc, "01-briefcase-map.png"), path.join(OUT_DIR, "og-briefcase.png"));
} else {
  console.warn("[build-briefcase-site] Warning: 01-briefcase-map.png not found for og-briefcase.png");
}

const PUBLIC_ASSETS = [
  "briefcase-favicon.svg",
  "briefcase-icon-192.png",
  "briefcase-icon-512.png",
  "briefcase-apple-touch-icon.png",
  "manifest-briefcase.webmanifest",
];
for (const asset of PUBLIC_ASSETS) {
  const src = path.join(FE_DIR, "public", asset);
  if (existsSync(src)) {
    cpSync(src, path.join(OUT_DIR, asset));
  }
}

const snapshotCandidates = [
  path.join(FE_DIR, "public", "briefcase-public-snapshot.json"),
  path.join(FE_DIR, "public", "public-snapshot.json"),
];
const snapshotSrc = snapshotCandidates.find((p) => existsSync(p));
if (snapshotSrc) {
  cpSync(snapshotSrc, path.join(OUT_DIR, "public-snapshot.json"));
} else {
  console.warn("[build-briefcase-site] Warning: no public snapshot JSON found; app will use /api/snapshot.");
}

writeFileSync(
  path.join(OUT_DIR, "robots.txt"),
  "User-agent: *\nAllow: /\n\nSitemap: https://intelbriefs.com/sitemap.xml\n",
  "utf8"
);

writeFileSync(
  path.join(OUT_DIR, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://intelbriefs.com/</loc>
    <changefreq>hourly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
  "utf8"
);

console.log(`[build-briefcase-site] Built IntelBriefs App-First site -> ${OUT_DIR}`);
