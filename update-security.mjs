// Regenerates the Content-Security-Policy hashes. Run after editing index.html:  node update-security.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const html = readFileSync("index.html", "utf8");
const hash = t => "'sha256-" + createHash("sha256").update(t, "utf8").digest("base64") + "'";
const grab = tag => [...html.matchAll(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "g"))].map(m => m[1]).filter(Boolean).map(hash);
const csp = [
  "default-src 'none'",
  `script-src ${grab("script").join(" ")}`,
  `style-src ${grab("style").join(" ")} https://fonts.googleapis.com`,
  "style-src-attr 'unsafe-inline'",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'none'",
  "form-action 'none'",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests"
].join("; ");
const headers = {
  "Content-Security-Policy": csp,
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin"
};
writeFileSync("vercel.json", JSON.stringify({ headers: [{ source: "/(.*)", headers: Object.entries(headers).map(([key, value]) => ({ key, value })) }] }, null, 2) + "\n");
writeFileSync("_headers", "/*\n" + Object.entries(headers).map(([k, v]) => `  ${k}: ${v}`).join("\n") + "\n");
console.log("Security headers updated (vercel.json and _headers).");
