import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';

const guideRoutes = [
  'installation', 'bot-setup', 'guides/examples', 'concepts', 'architecture', 'guides/rest',
  'guides/rich-messages', 'guides/guild-resources', 'guides/gateway', 'guides/interactions', 'guides/interaction-responses',
  'project/releases', 'project/verification',
];

const compare = (left, right) => left < right ? -1 : left > right ? 1 : 0;
const slug = (value) => value.replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
  .replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const doccPath = (base, path) => base + 'documentation/' + path.split('/').map((segment) =>
  encodeURIComponent(segment).replaceAll('(', '%28').replaceAll(')', '%29')).join('/') + '/';

export async function generateMarkdown({ release, version, commit, repository, graph, rendered }) {
  const base = `/reference/${version}/`;
  const markdown = `${base}markdown/`;
  const output = join(release, 'agent');
  await mkdir(join(output, 'markdown', 'guides'), { recursive: true });
  await mkdir(join(output, 'markdown', 'api'));

  const provenance = `Silicord ${version} · [release source](${repository}/tree/${commit}) · [Swift DocC](${base}documentation/silicord/)`;
  const guidePath = (route) => `guides/${route.split('/').at(-1)}.md`;
  const guides = [];
  for (const route of guideRoutes) {
    const input = await readFile(new URL(`../src/content/docs/${route}.md`, import.meta.url), 'utf8');
    if (route === 'installation' && !input.includes(`exact: "${version.slice(1)}"`)) {
      throw new Error(`Installation does not pin ${version}.`);
    }
    const fields = input.match(/^---\n([\s\S]*?)\n---\n+([\s\S]+)$/);
    const title = fields?.[1].match(/^title: (.+)$/m)?.[1];
    if (!title) throw new Error(`Missing Markdown guide metadata: ${route}`);
    const body = fields[2].trimEnd().replace(/\]\(\/([^()\s]*)\)/g, (_, target) => {
      const [path, fragment] = target.replace(/\/#/, '#').replace(/\/$/, '').split('#');
      const anchor = fragment ? '#' + fragment : '';
      if (guideRoutes.includes(path)) return `](${markdown + guidePath(path) + anchor})`;
      if (path === 'reference') return `](${markdown}index.md${anchor})`;
      return `](/${target})`;
    });
    const path = guidePath(route);
    await writeFile(join(output, 'markdown', path), `# ${title}\n\n${provenance}\n\n${body}\n`);
    guides.push({ title, path, body });
  }

  const groups = new Map();
  for (const symbol of graph.symbols) {
    const topic = rendered.get(symbol.identifier.precise);
    const path = topic.path.split('/');
    const root = path[1];
    const source = topic.metadata.remoteSource?.url;
    const name = symbol.pathComponents[0];
    const file = source && basename(new URL(source).pathname, '.swift');
    // Keep the REST client methods in independently retrievable endpoint groups.
    const extension = name === 'DiscordRESTClient' && file && file !== name ? file : null;
    const groupPath = `api/${root}${extension ? '--' + slug(extension) : ''}.md`;
    const group = groups.get(groupPath) ?? {
      path: groupPath, title: extension ? `${name}: ${extension}` : name,
      docc: doccPath(base, path.slice(0, 2).join('/')), entries: [],
    };
    groups.set(groupPath, group);

    const declaration = symbol.declarationFragments?.map(({ spelling }) => spelling).join('');
    if (!declaration) throw new Error(`Missing public declaration: ${symbol.identifier.precise}`);
    const description = symbol.docComment?.lines.map(({ text }) => text).join('\n').trim();
    group.entries.push({
      path: topic.path,
      markdown: [
        `## ${symbol.pathComponents.join('.')}`,
        `\`\`\`swift\n${declaration}\n\`\`\``,
        description,
        `[DocC](${doccPath(base, topic.path)})${source ? ` · [Source](${source})` : ''}`,
      ].filter(Boolean).join('\n\n'),
    });
  }

  const api = [...groups.values()].sort((a, b) => compare(a.path, b.path));
  for (const group of api) {
    group.entries.sort((a, b) => compare(a.path, b.path));
    const sections = group.entries.map(({ markdown }) => markdown).join('\n\n');
    await writeFile(join(output, 'markdown', group.path), `# ${group.title}\n\n${provenance}\n\n[API catalog](${markdown}index.md) · [Type in DocC](${group.docc})\n\n${sections}\n`);
  }

  const listing = (items) => items.map(({ title, path }) => `- [${title}](${markdown + path})`).join('\n');
  const catalog = `## Guides\n\n${listing(guides)}\n\n## Public API by type or endpoint group\n\n${listing(api)}\n`;
  await writeFile(join(output, 'markdown', 'index.md'), `# Silicord ${version} Markdown index\n\n${provenance}\n\n${catalog}`);
  const guideText = guides.map(({ title, body }) =>
    `## ${title}\n\n${body.replace(/^##(#+)? /gm, '###$1 ')}`).join('\n\n');
  await writeFile(join(output, 'llms-full.txt'), [
    `# Silicord ${version}\n\n${provenance}`,
    'Consolidated guides and public API catalog. Open a targeted API page for declarations, overloads, and source links.',
    catalog.trimEnd(), guideText,
  ].join('\n\n') + '\n');

  return { symbols: graph.symbols.length, guides: guides.length, apiPages: api.length };
}
