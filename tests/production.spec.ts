import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { productionSite, siteHeaders } from '../scripts/site-policy.mjs';

test('canonical origin is explicit and never inferred from a Netlify URL', () => {
  const netlify = { NETLIFY: 'true', URL: 'https://branch.example.test', DEPLOY_PRIME_URL: 'https://preview.example.test' };
  const value = 'https://docs.example.test/';
  expect(productionSite({})).toBeUndefined();
  expect(() => productionSite({ ...netlify, CONTEXT: 'production' })).toThrow('Set SILICORD_SITE_URL');
  expect(productionSite({ ...netlify, CONTEXT: 'production', SILICORD_SITE_URL: value })).toBe('https://docs.example.test');
  for (const CONTEXT of ['deploy-preview', 'branch-deploy', 'dev']) {
    expect(productionSite({ ...netlify, CONTEXT, SILICORD_SITE_URL: value })).toBeUndefined();
  }
  for (const invalid of [
    '', 'https://docs.example.test\n', 'http://docs.example.test', 'https://docs.example.test/guide',
    'https://user@docs.example.test', 'https://docs.example.test?', 'https://docs.example.test/#',
    'https://docs.example.test:99999', 'https://docs..example.test', 'https:///docs.example.test',
  ]) {
    expect(() => productionSite({ SILICORD_SITE_URL: invalid })).toThrow('absolute HTTPS origin');
  }
});

test('static headers and metadata match the build context', async ({ page, request }) => {
  const origin = productionSite(process.env);
  const headersFile = readFileSync('dist/_headers', 'utf8');
  for (const path of ['/', '/llms.txt', '/reference/v0.3.0/documentation/silicord/discordclient/',
    '/reference/v0.4.0/documentation/silicord/discordclient/',
    '/reference/v0.5.0/documentation/silicord/discordoutboundembed/']) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    for (const [name, value] of Object.entries(siteHeaders)) {
      expect(response.headers()[name.toLowerCase()], path).toBe(value);
      expect(headersFile).toContain(`  ${name}: ${value}\n`);
    }
  }
  expect(headersFile).toMatch(/^\/\*\n/);

  await page.goto('/architecture/');
  await expect(page).toHaveTitle('Architecture | Silicord');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Silicord v0\.5\.0/);
  const canonical = page.locator('link[rel="canonical"]');
  const socialUrl = page.locator('meta[property="og:url"]');
  const robots = await (await request.get('/robots.txt')).text();
  const sitemap = await request.get('/sitemap-index.xml');
  if (origin) {
    await expect(canonical).toHaveAttribute('href', `${origin}/architecture/`);
    await expect(socialUrl).toHaveAttribute('content', `${origin}/architecture/`);
    expect(robots).toContain(`Sitemap: ${origin}/sitemap-index.xml`);
    expect(sitemap.ok()).toBe(true);
    const urls = await (await request.get('/sitemap-0.xml')).text();
    expect(urls).toContain(`<loc>${origin}/reference/</loc>`);
    expect(urls).not.toMatch(/\/404\/|\/reference\/v\d+\.\d+\.\d+\/|llms(?:-full)?\.txt|robots\.txt/);
  } else {
    await expect(canonical).toHaveCount(0);
    await expect(socialUrl).toHaveCount(0);
    expect(robots).toBe('User-agent: *\nDisallow: /\n');
    expect(sitemap.status()).toBe(404);
  }

  expect((await page.goto('/not-a-documentation-page/'))?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('404');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(canonical).toHaveCount(0);
  await expect(socialUrl).toHaveCount(0);
});

test('search opened during Pagefind loading focuses the input when it arrives', async ({ page }) => {
  const loading = Promise.withResolvers<void>();
  await page.route('**/_astro/ui-core.*.js', async (route) => {
    await loading.promise;
    await route.continue();
  });

  try {
    await page.goto('/docs/', { waitUntil: 'domcontentloaded' });
    const trigger = page.getByRole('button', { name: 'Search', exact: true });
    await trigger.focus();
    await page.keyboard.press('Enter');

    const dialog = page.getByRole('dialog', { name: 'Search' });
    await expect(dialog).toBeVisible();
    const input = dialog.locator('input');
    await expect(input).toHaveCount(0);
    loading.resolve();
    await expect(input).toBeFocused();
    await page.keyboard.type('handoff');
    await expect(dialog.locator('a[href="/architecture/"]').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
  } finally {
    loading.resolve();
  }
});
