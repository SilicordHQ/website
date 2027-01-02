import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const release = 'v0.5.0';
const version = `/reference/${release}`;
const commit = 'f6c095426d717f9044f0deecb4c5dbc91ccc6904';
const source = 'https://github.com/SilicordHQ/silicord';
const catalog = `${version}/markdown/index.md`;
const threadAPI = `${version}/markdown/api/discordrestclient--discord-thread-endpoints.md`;
const metadata = JSON.parse(readFileSync(`reference-artifacts/${release}/provenance.json`, 'utf8'));

test('latest release, exact installation, and agent resources are discoverable', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Stable v0.5.0' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Silicord framework on GitHub' })).toHaveAttribute('href', source);
  await page.goto('/installation/');
  const manifest = page.getByRole('figure', { name: 'Package.swift' }).locator('pre');
  await expect(manifest).toContainText(`url: "${source}.git"`);
  await expect(manifest).toContainText('exact: "0.5.0"');
  await expect(page.getByRole('link', { name: 'Edit page' })).toHaveAttribute(
    'href', 'https://github.com/SilicordHQ/website/edit/main/src/content/docs/installation.md',
  );
  await expect(page.getByRole('link', { name: release, exact: true })).toHaveAttribute(
    'href', `${source}/releases/tag/${release}`,
  );

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Documentation for coding agents' }).click();
  await expect(page.locator('main pre')).toContainText('Package.resolved');
  await expect(page.getByRole('link', { name: 'discovery index' })).toHaveAttribute('href', '/llms.txt');

  const discovery = await request.get('/llms.txt');
  expect(discovery.ok()).toBe(true);
  expect(discovery.headers()['content-type']).toContain('text/plain');
  const index = await discovery.text();
  expect(index).toContain(`Latest stable: ${release}`);
  expect(index).toContain(`${source}/tree/${commit}`);
  expect(index).toContain(`${source}/releases/tag/${release}`);
  expect(metadata.frameworkRepository).toBe(source);
  expect(index).not.toContain('github.com/itssuross/silicord');
  expect(index).toContain('/reference/v0.4.0/markdown/index.md');
  expect(index).toContain('/guides/rich-messages/');
  expect(index).toContain('/reference/v0.3.0/documentation/silicord/');
  expect(index).toContain(catalog);
  expect(index.length).toBeLessThan(4_096);

  const latest = await request.get('/llms-full.txt');
  const pinned = await request.get(`${version}/llms-full.txt`);
  expect(latest.ok() && pinned.ok()).toBe(true);
  const full = await pinned.text();
  const latestFull = await latest.text();
  expect(latestFull).toBe(full);
  expect(latestFull).toContain(`url: "${source}.git"`);
  expect(full).toContain(`# Silicord ${release}`);
  expect(full).toContain('## Guild resources and threads');
  expect(full).toContain(threadAPI);
  expect(full).toContain('## Rich messages');
  expect(Buffer.byteLength(full)).toBeLessThan(100 * 1024);

  const rich = await request.get(`${version}/markdown/guides/rich-messages.md`);
  expect(rich.ok()).toBe(true);
  const richText = await rich.text();
  expect(richText).toContain('editOriginalMessage(embeds:');
  expect(richText).toContain('createFollowUpMessage(');
  expect(Buffer.byteLength(richText)).toBeLessThan(7_000);
  const embed = await request.get(`${version}/markdown/api/discordoutboundembed.md`);
  expect(await embed.text()).toContain('struct DiscordOutboundEmbed');
  const previous = await request.get('/reference/v0.4.0/markdown/guides/installation.md');
  expect(await previous.text()).toContain('exact: "0.4.0"');

  const targeted = await request.get(threadAPI);
  expect(targeted.ok()).toBe(true);
  expect(targeted.headers()['content-type']).not.toContain('text/html');
  const api = await targeted.text();
  expect(api).toContain('func startThread(from message: MessageID');
  expect(api).toContain('func startThread(in parent: ChannelID');
  expect(api).toContain('before: DiscordThreadArchiveCursor? = nil');
  expect(api).toContain('before: ChannelID? = nil');
  expect(api).toContain(`${metadata.frameworkRepository}/blob/${commit}/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L`);
  const snapshot = await request.get(`${version}/markdown/guides/installation.md`);
  expect(snapshot.ok()).toBe(true);
  expect(await snapshot.text()).toContain('exact: "0.5.0"');
  expect((await request.get(`${version}/markdown/api/not-a-symbol.md`)).status()).toBe(404);
});

test('every Markdown declaration has matching versioned DocC and source provenance', async ({ request }) => {
  expect(metadata.frameworkCommit).toBe(commit);
  const directory = `dist${version}/markdown/api`;
  const files = readdirSync(directory);
  expect(files).toHaveLength(metadata.markdown.apiPages);
  const seen = new Set<string>();
  let sources = 0;
  for (const file of files) {
    const markdown = readFileSync(`${directory}/${file}`, 'utf8');
    const links = [...markdown.matchAll(/^\[DocC\]\(([^)]+)\)(?: · \[Source\]\(([^)]+)\))?$/gm)];
    expect(links.length, file).toBeGreaterThan(0);
    expect(markdown).not.toMatch(/file:\/\/|\/(?:Users|private\/tmp)\//);
    for (const [, href, remote] of links) {
      expect(href.startsWith(`${version}/documentation/silicord/`), href).toBe(true);
      const relative = decodeURIComponent(href.slice(version.length + 1, -1));
      const json = JSON.parse(readFileSync(`dist${version}/data/${relative}.json`, 'utf8'));
      expect(json.metadata.externalID, href).toBeTruthy();
      expect(seen.has(json.metadata.externalID), href).toBe(false);
      seen.add(json.metadata.externalID);
      expect(existsSync(`dist${version}/${relative}/index.html`), href).toBe(true);
      expect(remote, href).toBe(json.metadata.remoteSource?.url);
      if (remote) {
        expect(remote.startsWith(`${metadata.frameworkRepository}/blob/${commit}/Sources/Silicord/`), href).toBe(true);
        expect(remote, href).toMatch(/#L\d+$/);
        sources++;
      }
    }
  }
  expect(seen.size).toBe(metadata.symbols);
  expect(sources).toBe(metadata.sourceLinks);
  const index = await request.get(catalog);
  expect(index.ok()).toBe(true);
  expect(await index.text()).toContain(threadAPI);
  const endpoint = (await (await request.get(threadAPI)).text()).match(/^\[DocC\]\(([^)]+)\)/m)?.[1];
  expect(endpoint).toBeTruthy();
  expect((await request.get(endpoint!)).status()).toBe(200);
});
