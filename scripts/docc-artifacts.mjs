import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const artifacts = new URL('../reference-artifacts/', import.meta.url);
export const frameworkRepository = 'https://github.com/SilicordHQ/silicord';
const historicalRepository = 'https://github.com/itssuross/silicord';
const historicalVersions = new Set(['v0.3.0', 'v0.4.0']);
const stableRelease = 'v0.5.0';
export const releasePattern = /^v\d+\.\d+\.\d+$/;
export const commitPattern = /^[0-9a-f]{40}$/;

export function referenceSourceRepository(version) {
  return historicalVersions.has(version) ? historicalRepository : frameworkRepository;
}

export async function artifactDigest(directory) {
  const root = fileURLToPath(directory);
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  const files = entries.filter((entry) => !entry.isDirectory()).map((entry) => {
    if (!entry.isFile()) throw new Error(`Not a regular reference artifact file: ${entry.name}`);
    return relative(root, `${entry.parentPath}${sep}${entry.name}`).split(sep).join('/');
  }).sort();

  const digest = createHash('sha256');
  for (const path of files) {
    const content = await readFile(new URL(path.split('/').map(encodeURIComponent).join('/'), directory));
    const checksum = createHash('sha256').update(content).digest('hex');
    digest.update(JSON.stringify([path, checksum]) + '\n');
  }
  return digest.digest('hex');
}

export default function doccArtifacts() {
  return {
    name: 'silicord-docc-artifacts',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const releases = await readdir(artifacts, { withFileTypes: true });
        if (releases.length === 0) throw new Error('No generated DocC reference releases are available.');

        const versions = [];
        for (const release of releases) {
          const version = release.name;
          if (!release.isDirectory() || !releasePattern.test(version)) {
            throw new Error(`Invalid DocC release directory: ${version}`);
          }

          const basePath = `/reference/${version}/`;
          const root = new URL(`${version}/`, artifacts);
          const site = new URL('site/', root);
          const metadata = JSON.parse(await readFile(new URL('provenance.json', root), 'utf8'));
          if (metadata.frameworkRepository !== referenceSourceRepository(version) || metadata.version !== version ||
              !commitPattern.test(metadata.frameworkCommit) || metadata.hostingBasePath !== basePath ||
              metadata.module !== 'Silicord' || metadata.sha256 !== await artifactDigest(site)) {
            throw new Error(`Invalid provenance or checksum for DocC ${version}.`);
          }

          // Run after Starlight's build hook so Pagefind does not crawl DocC application shells.
          const destination = new URL(basePath.slice(1), dir);
          await mkdir(new URL('reference/', dir), { recursive: true });
          await cp(site, destination, { recursive: true, force: false, errorOnExist: true });
          if (metadata.markdown) {
            const agent = new URL('agent/', root);
            if (metadata.markdown.symbols !== metadata.symbols ||
                metadata.markdown.sha256 !== await artifactDigest(agent)) {
              throw new Error(`Invalid Markdown provenance or checksum for ${version}.`);
            }
            await cp(new URL('markdown/', agent), new URL('markdown/', destination), {
              recursive: true, force: false, errorOnExist: true,
            });
            await cp(new URL('llms-full.txt', agent), new URL('llms-full.txt', destination), {
              force: false, errorOnExist: true,
            });
          }
          versions.push(metadata);
          logger.info(`Copied static Swift DocC files at ${basePath}`);
        }
        const current = versions.find(({ version }) => version === stableRelease);
        if (!current?.markdown) throw new Error(`Missing stable Markdown reference for ${stableRelease}.`);
        const consolidated = await readFile(new URL(`reference/${stableRelease}/llms-full.txt`, dir), 'utf8');
        await writeFile(new URL('llms-full.txt', dir), consolidated.replaceAll(historicalRepository, frameworkRepository));

        const versionLinks = [current, ...versions.filter((release) => release !== current)]
          .map(({ version, frameworkCommit, markdown }) =>
            `- ${version}: [DocC](/reference/${version}/documentation/silicord/), ` +
            (markdown ? `[Markdown index](/reference/${version}/markdown/index.md), ` : '') +
            `[source](${frameworkRepository}/tree/${frameworkCommit})`).join('\n');
        await writeFile(new URL('llms.txt', dir), `# Silicord

> Swift library for Discord bots on Apple Silicon (arm64), macOS 26.6 or later, and Swift 6.4 or later. Latest stable: ${stableRelease}.

Silicord covers a subset of Discord v10 REST and Gateway APIs. Gateway is unsharded and uses uncompressed JSON; voice is not supported. Match the reference to the version in Package.resolved. Start with targeted Markdown or DocC before loading the consolidated guides.

## Getting started

- [Installation](/installation/): SwiftPM and platform requirements.
- [Bot setup](/bot-setup/): permissions, intents, and test application.
- [Examples](/guides/examples/): tagged ping and slash bots.

## Guides

- [REST](/guides/rest/) and [guild resources and threads](/guides/guild-resources/).
- [Rich messages](/guides/rich-messages/): embeds, edits, and interaction replies.
- [Gateway](/guides/gateway/): intents, lifecycle, and typed payloads.
- [Commands and interactions](/guides/interactions/) and [responses](/guides/interaction-responses/).
- [Architecture](/architecture/) and [release history](/project/releases/).
- [Coding agent instructions](/reference-agents/): copyable AGENTS.md snippet.
- [Latest stable consolidated Markdown](/llms-full.txt): guides and API catalog.
- [${stableRelease} consolidated Markdown](/reference/${stableRelease}/llms-full.txt): immutable snapshot.

## Versioned references

${versionLinks}
- [Latest release notes](${frameworkRepository}/releases/tag/${stableRelease})
`);

      },
    },
  };
}
