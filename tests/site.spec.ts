import { readdirSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const builtFiles = readdirSync('dist', { recursive: true, encoding: 'utf8' });
const builtRoutes = builtFiles
  .filter((path) => path === 'index.html' || path.endsWith('/index.html'))
  .map((path) => '/' + path.slice(0, -'index.html'.length))
  .sort();
const routes = builtRoutes.filter((path) => !/^\/reference\/v\d+\.\d+\.\d+\//.test(path));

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
      if (/\.(md|txt)$/.test(pathname)) {
        expect(builtFiles, label).toContain(pathname.slice(1));
        continue;
      }
      expect(builtRoutes, label).toContain(pathname);
      const ids = idsByPath.get(pathname);
      if (hash) expect(ids, label).toContain(decodeURIComponent(hash.slice(1)));
    }
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test('homepage and documentation pass basic automated accessibility checks', async ({ page }) => {
      for (const path of routes) {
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
  const ecosystem = page.getByRole('region', { name: 'Silicord ecosystem' });
  await expect(ecosystem.getByRole('link', { name: 'Join the Silicord Discord' }))
    .toHaveAttribute('href', 'https://discord.gg/Pe9BpwgtZr');
  await page.getByRole('link', { name: 'Browse all sections' }).click();
  await page.getByRole('button', { name: 'Menu' }).click();
  const sidebar = page.getByRole('navigation', { name: 'Main' });
  for (const [name, repository] of [
    ['Standalone examples', 'examples'],
    ['Bot template', 'bot-template'],
    ['Community bot', 'community-bot'],
  ]) {
    const expected = `https://github.com/SilicordHQ/${repository}`;
    await expect(sidebar.getByRole('link', { name, exact: true })).toBeVisible();
    await expect(sidebar.getByRole('link', { name, exact: true })).toHaveAttribute('href', expected);
  }
  await sidebar.getByRole('link', { name: 'Installation', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible();
  await page.getByRole('link', { name: 'Set up a Discord test application' }).click();
  await page.getByRole('link', { name: 'run the ping bot and slash command examples' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Run the example bots' })).toBeVisible();
  expect(await page.locator('html').evaluate((root) => root.scrollWidth)).toBeLessThanOrEqual(375);

  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.getByRole('dialog').locator('input').fill('Snowflake');
  const result = page.getByRole('dialog').locator('a[href="/concepts/"]');
  await expect(result).toHaveText('Core concepts');
  await result.click();
  await expect(page).toHaveURL('/concepts/');
});

test('desktop sidebar, theme selection, and keyboard search work', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('/docs/');
  await expect(page.getByRole('banner').getByRole('link', { name: 'Join the Silicord Discord' }))
    .toHaveAttribute('href', 'https://discord.gg/Pe9BpwgtZr');
  await expect(page.getByRole('main').getByRole('link', { name: 'v0.1.0 release' }))
    .toHaveAttribute('href', 'https://github.com/SilicordHQ/community-bot/releases/tag/v0.1.0');
  const sidebar = page.getByRole('navigation', { name: 'Main' });
  for (const group of ['Getting started', 'Fundamentals', 'Guides', 'API reference', 'Project information']) {
    await expect(sidebar.getByText(group, { exact: true })).toBeVisible();
  }

  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/docs/#_top');

  await page.getByRole('combobox', { name: 'Select theme' }).selectOption('dark');
  await sidebar.getByRole('link', { name: 'Reference overview' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  const searchButton = page.getByRole('button', { name: 'Search', exact: true });
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(searchButton).toBeFocused();
  // Starlight mounts the Pagefind input when the browser is idle.
  await expect(page.locator('site-search dialog input')).toBeAttached();
  await page.keyboard.press('Enter');
  const search = page.getByRole('dialog', { name: 'Search' });
  await expect(search).toBeVisible();
  const input = search.locator('input');
  await expect(input).toBeFocused();
  await page.keyboard.type('Snowflake');
  await expect(search.locator('a[href="/concepts/"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(search).not.toBeVisible();
  await expect(searchButton).toBeFocused();
  await page.keyboard.press('Control+k');
  await expect(search).toBeVisible();
});

test('homepage and docs fit narrow, medium, and wide layouts', async ({ page }) => {
  for (const width of [320, 768, 800, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of routes) {
      await page.goto(path);
      const context = `${path} at ${width}px`;
      const hasPageOverflow = await page.locator('html').evaluate((element) =>
        element.scrollWidth > element.clientWidth);
      expect(hasPageOverflow, context).toBe(false);

      const codeBlocks = page.locator('.expressive-code pre');
      const hasCodeOverflow = await codeBlocks.evaluateAll((blocks) =>
        blocks.some((block) => block.scrollWidth > block.clientWidth + 1));
      expect(hasCodeOverflow, context).toBe(false);
    }
  }
});
