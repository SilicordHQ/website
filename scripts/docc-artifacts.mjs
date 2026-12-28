import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir } from 'node:fs/promises';
import { relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const artifacts = new URL('../reference-artifacts/', import.meta.url);
export const frameworkRepository = 'https://github.com/itssuross/silicord';
export const releasePattern = /^v\d+\.\d+\.\d+$/;
export const commitPattern = /^[0-9a-f]{40}$/;

export async function artifactDigest(directory) {
  const root = fileURLToPath(directory);
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  const files = entries.filter((entry) => !entry.isDirectory()).map((entry) => {
    if (!entry.isFile()) throw new Error(`Not a regular DocC artifact file: ${entry.name}`);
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

        for (const release of releases) {
          const version = release.name;
          if (!release.isDirectory() || !releasePattern.test(version)) {
            throw new Error(`Invalid DocC release directory: ${version}`);
          }

          const basePath = `/reference/${version}/`;
          const root = new URL(`${version}/`, artifacts);
          const site = new URL('site/', root);
          const metadata = JSON.parse(await readFile(new URL('provenance.json', root), 'utf8'));
          if (metadata.frameworkRepository !== frameworkRepository || metadata.version !== version ||
              !commitPattern.test(metadata.frameworkCommit) || metadata.hostingBasePath !== basePath ||
              metadata.module !== 'Silicord' || metadata.sha256 !== await artifactDigest(site)) {
            throw new Error(`Invalid provenance or checksum for DocC ${version}.`);
          }

          // Run after Starlight's build hook so Pagefind does not crawl DocC application shells.
          const destination = new URL(basePath.slice(1), dir);
          await mkdir(new URL('reference/', dir), { recursive: true });
          await cp(site, destination, { recursive: true, force: false, errorOnExist: true });
          logger.info(`Copied static Swift DocC files at ${basePath}`);
        }
      },
    },
  };
}
