import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { arch, platform } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { generateMarkdown } from './generate-reference-markdown.mjs';
import {
  artifactDigest, artifacts, commitPattern, frameworkRepository, referenceSourceRepository, releasePattern,
} from './docc-artifacts.mjs';

const [version, commit] = process.argv.slice(2);
if (process.argv.length !== 4 || !releasePattern.test(version) || !commitPattern.test(commit)) {
  throw new Error('Usage: node scripts/generate-docc.mjs v<major>.<minor>.<patch> <40-character release SHA>');
}
if (platform() !== 'darwin' || arch() !== 'arm64') {
  throw new Error('Generate Silicord DocC on Apple Silicon using a supported macOS and Xcode toolchain.');
}

function run(command, args, cwd, env = process.env) {
  return execFileSync(command, args, { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
}

const swift = run('xcrun', ['swift', '--version']).split('\n')[0];
const xcode = run('xcodebuild', ['-version']).replace('\nBuild version ', ' (') + ')';
const cache = fileURLToPath(new URL('../.astro/', import.meta.url));
await mkdir(cache, { recursive: true });
const work = await mkdtemp(join(cache, 'docc-'));

try {
  const checkout = join(work, 'framework');
  await mkdir(checkout);
  run('git', ['init', '--quiet'], checkout);
  run('git', ['fetch', '--quiet', '--depth', '1', `${frameworkRepository}.git`, `refs/tags/${version}`], checkout);
  const resolved = run('git', ['rev-parse', 'FETCH_HEAD^{commit}'], checkout);
  if (resolved !== commit) throw new Error(`Tag ${version} resolved to ${resolved}, not ${commit}.`);
  run('git', ['switch', '--quiet', '--detach', resolved], checkout);
  const canonicalCheckout = run('git', ['rev-parse', '--show-toplevel'], checkout);

  const extracted = run('xcrun', [
    'swift', 'package', '--scratch-path', join(work, 'build'), 'dump-symbol-graph',
    '--skip-synthesized-members', '--minimum-access-level', 'public',
  ], checkout);
  const graphDirectory = extracted.match(/^Files written to (.+)$/m)?.[1];
  if (!graphDirectory) throw new Error('SwiftPM did not report a symbol graph directory.');

  const graphPath = join(graphDirectory, 'Silicord.symbols.json');
  const graphData = await readFile(graphPath);
  const graph = JSON.parse(graphData);
  if (graph.module.name !== 'Silicord' || !graph.symbols.length) throw new Error('Missing Silicord library symbols.');
  const graphInput = join(work, 'symbols');
  await mkdir(graphInput);
  await writeFile(join(graphInput, 'Silicord.symbols.json'), graphData);

  const release = join(work, version);
  const site = join(release, 'site');
  const hostingBasePath = `/reference/${version}/`;
  const sourceRepository = referenceSourceRepository(version);
  const sourceBase = `${sourceRepository}/blob/${commit}/`;
  await mkdir(release);
  run('xcrun', [
    'docc', 'convert', 'Sources/Silicord/Silicord.docc',
    '--additional-symbol-graph-dir', graphInput, '--output-dir', site, '--warnings-as-errors',
    '--transform-for-static-hosting', '--hosting-base-path', hostingBasePath,
    '--checkout-path', canonicalCheckout, '--source-service', 'github', '--source-service-base-url', sourceBase,
  ], checkout, { ...process.env, DOCC_JSON_PRETTYPRINT: 'YES' });

  const rendered = new Map();
  const sourceLines = new Map();
  let sourceLinks = 0;
  const data = join(site, 'data', 'documentation');
  for (const path of await readdir(data, { recursive: true })) {
    if (!path.endsWith('.json')) continue;
    const { metadata } = JSON.parse(await readFile(join(data, path), 'utf8'));
    if (metadata.externalID) rendered.set(metadata.externalID, { path: path.slice(0, -5), metadata });

    const url = metadata.remoteSource?.url;
    if (url) {
      if (!url.startsWith(`${sourceBase}Sources/Silicord/`) || !/#L\d+$/.test(url)) {
        throw new Error(`Invalid source provenance in ${path}.`);
      }
      const [file, line] = url.slice(sourceBase.length).split('#L');
      if (file.split('/').includes('..')) throw new Error(`Unsafe source path: ${file}`);
      if (!sourceLines.has(file)) {
        const source = await readFile(join(checkout, decodeURIComponent(file)), 'utf8');
        sourceLines.set(file, source.trimEnd().split('\n').length);
      }
      if (+line < 1 || +line > sourceLines.get(file)) throw new Error(`Invalid source line: ${url}`);
      sourceLinks++;
    }

    const html = join(site, 'documentation', path.slice(0, -5), 'index.html');
    if (!(await readFile(html, 'utf8')).includes(`var baseUrl = "${hostingBasePath}"`)) {
      throw new Error(`Missing static hosting base in ${path}.`);
    }
  }
  const missing = graph.symbols.filter((symbol) => !rendered.has(symbol.identifier.precise));
  if (missing.length || sourceLinks === 0) {
    throw new Error(`Incomplete DocC output: ${missing.length} missing symbols, ${sourceLinks} source links.`);
  }

  // The renderer has no page at its base URL, so redirect only the version root.
  const modulePath = `${hostingBasePath}documentation/silicord/`;
  await writeFile(join(site, 'index.html'), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="refresh" content="0; url=${modulePath}">
    <title>Silicord ${version} API reference</title>
  </head>
  <body>
    <p><a href="${modulePath}">Open the Silicord ${version} API reference</a></p>
    <p><a href="/reference/">All API reference versions</a></p>
  </body>
</html>
`);

  const sha256 = await artifactDigest(pathToFileURL(site + '/'));
  const destination = new URL(`${version}/`, artifacts);
  const current = existsSync(destination)
    ? JSON.parse(await readFile(new URL('provenance.json', destination), 'utf8'))
    : undefined;
  if (current && current.frameworkCommit !== commit) {
    throw new Error(`${version} is already pinned to ${current.frameworkCommit}.`);
  }

  let markdown;
  if (!current || current.markdown) {
    const coverage = await generateMarkdown({ release, version, commit, repository: sourceRepository, graph, rendered });
    markdown = { ...coverage, sha256: await artifactDigest(pathToFileURL(join(release, 'agent') + '/')) };
  }
  const metadata = {
    version, frameworkRepository: sourceRepository, frameworkCommit: commit, swift, xcode, module: graph.module.name,
    hostingBasePath, symbols: graph.symbols.length, sourceLinks, sha256, markdown,
  };
  if (current) {
    if (sha256 !== current.sha256 || sha256 !== await artifactDigest(new URL('site/', destination))) {
      throw new Error(`Regenerated ${version} differs from the committed artifact. Existing files were not overwritten.`);
    }
    if (markdown && (markdown.sha256 !== current.markdown.sha256 ||
        markdown.sha256 !== await artifactDigest(new URL('agent/', destination)))) {
      throw new Error(`Regenerated Markdown for ${version} differs. Existing files were not overwritten.`);
    }
    console.log(`Regenerated ${version} matches the committed artifact: ${sha256}`);
  } else {
    await mkdir(artifacts, { recursive: true });
    await writeFile(join(release, 'provenance.json'), JSON.stringify(metadata, null, 2) + '\n');
    await rename(release, destination);
    console.log(`Generated DocC ${version}: ${metadata.symbols} symbols, ${sourceLinks} source links, SHA-256 ${sha256}`);
  }
  if (markdown) console.log(`Markdown ${version}: ${markdown.symbols} symbols, ${markdown.apiPages} API pages, SHA-256 ${markdown.sha256}`);
} finally {
  await rm(work, { recursive: true, force: true });
}
