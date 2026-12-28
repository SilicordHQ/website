import { readdirSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = readdirSync('dist', { recursive: true, encoding: 'utf8' })
  .filter((path) => path === 'index.html' || path.endsWith('/index.html'))
  .map((path) => '/' + path.slice(0, -'index.html'.length))
  .sort();

test('built pages and internal anchor links resolve', async ({ page }) => {
  expect(routes).toContain('/');
  expect(routes).toContain('/docs/');

  const idsByPath = new Map<string, string[]>();
  const linksByPath = new Map<string, string[]>();
  for (const path of routes) {
    const response = await page.goto(path);
    expect(response?.ok(), path).toBe(true);
    idsByPath.set(path, await page.locator('[id]').evaluateAll((nodes) => nodes.map((node) => node.id)));
    linksByPath.set(path, await page.locator('a[href]').evaluateAll((nodes) =>
      nodes.map((node) => (node as HTMLAnchorElement).href)));
  }

  const origin = new URL(page.url()).origin;
  for (const [source, links] of linksByPath) {
    for (const href of new Set(links)) {
      const { origin: targetOrigin, pathname, hash } = new URL(href);
      if (targetOrigin !== origin) continue;
      const label = `${source} links to ${pathname}${hash}`;
      const ids = idsByPath.get(pathname);
      expect(ids, label).toBeDefined();
      if (hash) expect(ids, label).toContain(decodeURIComponent(hash.slice(1)));
    }
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test('homepage and documentation pass basic automated accessibility checks', async ({ page }) => {
      for (const path of ['/', '/docs/', '/installation/']) {
        await page.goto(path);
        await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
        // Expressive Code makes overflowing blocks focusable after layout settles.
        await expect.poll(() => page.locator('.expressive-code pre').evaluateAll((blocks) =>
          blocks.every((block) => block.scrollWidth <= block.clientWidth || block.tabIndex === 0))).toBe(true);
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze();
        expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })), path)
          .toEqual([]);
      }
    });
  });
}

test('mobile navigation and local search work', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.getByRole('link', { name: 'Read the docs' }).click();
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('link', { name: 'Installation', exact: true }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible();
  expect(await page.locator('html').evaluate((root) => root.scrollWidth)).toBeLessThanOrEqual(375);

  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.getByRole('dialog').locator('input').fill('Snowflake');
  const result = page.getByRole('dialog').locator('a[href="/concepts/"]');
  await expect(result).toHaveText('Core concepts');
  await result.click();
  await expect(page).toHaveURL('/concepts/');
});
