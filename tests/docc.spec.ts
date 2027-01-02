import { expect, test } from '@playwright/test';

const version = '/reference/v0.3.0';
const modulePath = `${version}/documentation/silicord`;
const commit = 'ac74bcd4f06e9d5569d4e934052e25fabe6ef2d3';

test('the Starlight reference, DocC navigator and browser history stay connected', async ({ page }) => {
  await page.goto('/reference/');
  await expect(page.getByRole('heading', { name: 'API reference', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Silicord v0.3.0 API reference' }).click();
  await expect(page).toHaveURL(`${modulePath}/`);
  await expect(page.getByRole('heading', { name: 'Silicord', level: 1 })).toBeVisible();

  await page.getByRole('main').getByRole('link', { name: 'DiscordClient', exact: true }).first().click();
  await expect(page.getByRole('heading', { name: 'DiscordClient', level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'DiscordClient.swift' })).toHaveAttribute(
    'href', `https://github.com/itssuross/silicord/blob/${commit}/Sources/Silicord/DiscordClient.swift#L6`,
  );

  expect((await page.reload())?.ok()).toBe(true);
  await expect(page.getByRole('heading', { name: 'DiscordClient', level: 1 })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Silicord', level: 1 })).toBeVisible();
  await page.goForward();
  await expect(page.getByRole('heading', { name: 'DiscordClient', level: 1 })).toBeVisible();

  await page.getByPlaceholder('Filter', { exact: true }).pressSequentially('DiscordRESTClient');
  await page.locator('nav').getByRole('link', { name: 'DiscordRESTClient', exact: true }).first().press('Enter');
  await expect(page.getByRole('heading', { name: 'DiscordRESTClient', level: 1 })).toBeVisible();
});

test('the version root and direct public symbol URLs work from static files', async ({ page, request, baseURL }) => {
  const failed: string[] = [];
  const external: string[] = [];
  const assets = new Set<string>();
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.origin !== baseURL) external.push(url.origin);
  });
  page.on('response', (response) => {
    const path = new URL(response.url()).pathname;
    if (response.status() >= 400) failed.push(`${response.status()} ${path}`);
    if (response.ok()) assets.add(path);
  });

  await page.goto(`${version}/`);
  await expect(page).toHaveURL(`${modulePath}/`);
  await expect(page.getByRole('heading', { name: 'Silicord', level: 1 })).toBeVisible();

  const symbols = [
    'DiscordRESTClient', 'ChannelID', 'DiscordGatewayEvent', 'DiscordGatewayConnection',
    'DiscordApplicationCommandDefinition', 'DiscordCommandRouter', 'DiscordInteractionHandlers',
    'DiscordCommandResponder', 'DiscordAutocompleteResponder',
  ];
  for (const symbol of symbols) {
    const response = await page.goto(`${modulePath}/${symbol.toLowerCase()}/`);
    expect(response?.status(), symbol).toBe(200);
    await expect(page.getByRole('heading', { name: symbol, level: 1, exact: true })).toBeVisible();
  }

  const initializer = `${modulePath}/discordclient/init(rest:intents:)/`;
  expect((await page.goto(initializer))?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'init(rest:intents:)', level: 1 })).toBeVisible();

  expect(failed).toEqual([]);
  expect(external).toEqual([]);
  for (const type of ['css', 'js', 'data']) {
    expect([...assets].some((path) => path.startsWith(`${version}/${type}/`)), type).toBe(true);
  }
  expect((await request.get(`${version}/index/index.json`)).ok()).toBe(true);
  expect((await request.get(`${version}/favicon.ico`)).ok()).toBe(true);
  expect((await request.get(`${modulePath}/not-a-symbol/`)).status()).toBe(404);
  expect((await request.get('/not-a-guide/')).status()).toBe(404);
});

test('the latest DocC supports direct resource deep links and refresh', async ({ page, request }) => {
  const root = '/reference/v0.5.0';
  const module = `${root}/documentation/silicord`;
  const pin = 'f6c095426d717f9044f0deecb4c5dbc91ccc6904';

  await page.goto('/reference/');
  const versions = page.getByRole('main').locator('table a[href$="/documentation/silicord/"]');
  await expect(versions).toHaveCount(3);
  await expect(versions.nth(1)).toHaveAttribute('href', '/reference/v0.4.0/documentation/silicord/');
  await expect(versions.first()).toHaveAttribute('href', `${module}/`);
  await versions.first().click();
  await expect(page.getByRole('heading', { name: 'Silicord', exact: true, level: 1 })).toBeVisible();
  await page.goto(`${root}/`);
  await expect(page).toHaveURL(`${module}/`);

  for (const [path, name] of [
    ['discordoutboundembed', 'DiscordOutboundEmbed'],
    ['discordmessagecreate', 'DiscordMessageCreate'],
    ['discordembed', 'DiscordEmbed'],
    ['discordattachment', 'DiscordAttachment'],
    ['discordcommandresponder/replywithmessage(_:visibility:)', 'replyWithMessage(_:visibility:)'],
    ['discordguild', 'DiscordGuild'],
    ['discordguildmember', 'DiscordGuildMember'],
    ['discordrole', 'DiscordRole'],
    ['discordchannel', 'DiscordChannel'],
    ['discordrestclient/threadmembers(in:withmember:after:limit:)', 'threadMembers(in:withMember:after:limit:)'],
    ['discordgatewayevent/payload-swift.enum/threadlistsync(_:)', 'DiscordGatewayEvent.Payload.threadListSync(_:)'],
  ]) {
    const url = `${module}/${path}`;
    expect((await page.goto(url))?.status(), url).toBe(200);
    await expect(page.getByRole('heading', { name, exact: true, level: 1 })).toBeVisible();
    expect((await page.reload())?.ok()).toBe(true);
    await expect(page.getByRole('heading', { name, exact: true, level: 1 })).toBeVisible();
  }
  await expect(page.getByRole('link', { name: 'DiscordGatewayEvent.swift' })).toHaveAttribute(
    'href', new RegExp(`/blob/${pin}/Sources/Silicord/Gateway/DiscordGatewayEvent\\.swift#L[0-9]+$`),
  );
  expect((await request.get(`${module}/not-a-symbol/`)).status()).toBe(404);
  expect((await request.get('/reference/v9.9.9/')).status()).toBe(404);
});
