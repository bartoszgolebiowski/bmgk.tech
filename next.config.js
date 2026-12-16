const { i18n } = require("./next-i18next.config");

/**
 * Security headers applied to every route.
 *
 * Next.js (pages router) and Chakra/Emotion inject inline <script>/<style>
 * tags, so `script-src`/`style-src` must allow `'unsafe-inline'`. The policy
 * still blocks object embedding, framing and requests to unexpected hosts.
 *
 * HSTS: both known subdomains (plctianetlibrary, vass6plccreator) are served
 * over HTTPS on Vercel, so `includeSubDomains` is safe. `preload` is left out
 * on purpose — it is hard to roll back once submitted to the preload list.
 */
const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

// Development needs eval for React Fast Refresh and ws:// for the HMR socket.
const devHeaders = securityHeaders
  .filter((h) => h.key !== "Content-Security-Policy")
  .concat([
    {
      key: "Content-Security-Policy",
      value:
        "default-src 'self' 'unsafe-eval' 'unsafe-inline'; connect-src 'self' ws: wss:; img-src 'self' data: https:; font-src 'self' data:; object-src 'none'",
    },
  ]);

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    agentUpgrade: "security",
  },
  i18n,
  async headers() {
    return [
      {
        // With i18n enabled, `/(.*)` is rewritten to `/(en|pl)/(.*)` and would
        // miss the top-level `/` and `/pl` routes, so a named wildcard is used.
        source: "/:path*",
        headers: process.env.NODE_ENV === "production" ? securityHeaders : devHeaders,
      },
    ];
  },
};
