import { writeFile } from 'node:fs/promises';

/** @param {NodeJS.ProcessEnv} env */
export function productionSite({ SILICORD_SITE_URL: value, NETLIFY, CONTEXT }) {
  if (value === undefined) {
    if (NETLIFY === 'true' && CONTEXT === 'production') {
      throw new Error('Set SILICORD_SITE_URL to the confirmed production HTTPS origin before deploying.');
    }
    return undefined;
  }

  const site = URL.parse(value);
  if (value.trim() !== value || !/^https:\/\/[a-z\d.-]+(?::\d+)?\/?$/i.test(value) || !site ||
      !site.hostname.includes('.') || !site.hostname.split('.').every(
        (label) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label)
      )) {
    throw new Error('SILICORD_SITE_URL must be an absolute HTTPS origin without credentials, a path, a query, or a fragment.');
  }

  // Do not substitute any of Netlify's deploy-specific URLs or advertise previews.
  return NETLIFY === 'true' && CONTEXT !== 'production' ? undefined : site.origin;
}

export const siteHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), geolocation=(), microphone=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'none'",
  ].join('; '),
};

/** @returns {import('astro').AstroIntegration} */
export function netlifyHeaders() {
  return {
    name: 'silicord-static-headers',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const lines = Object.entries(siteHeaders).map(([name, value]) => `  ${name}: ${value}`);
        await writeFile(new URL('_headers', dir), ['/*', ...lines, ''].join('\n'));
      },
    },
  };
}
