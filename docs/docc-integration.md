# Versioned Swift DocC reference

The Starlight landing page is `/reference/`. Each released API has its own static tree, such as `/reference/v0.3.0/`. That version root redirects to the module page at `/reference/v0.3.0/documentation/silicord/`. Each symbol has its own generated directory index and render JSON. DocC navigation uses URLs without a trailing slash. Astro preview accepts both forms, as a directory-index host does. The host needs no catch-all rewrite.

## Artifact distribution

The generated tree is committed at `reference-artifacts/v0.3.0/site/`, alongside a `provenance.json` that records the exact source revision, build toolchain, symbol counts, and SHA-256. A clean checkout is sufficient. The build verifies the tree and copies it to `dist/reference/v0.3.0/` after Starlight builds the Pagefind index. The files never enter the Starlight content collection. Pagefind searches the guides and the reference landing page; use DocC's own navigator inside the reference. DocC needs JavaScript to render its pages.

A versioned GitHub release archive would reduce the number of tracked files, but would add a download and extraction step, another availability dependency, and digest pinning across two publication steps. The generated tree is small enough to keep in Git. Storing the directory indexes directly also exposes route and data changes in a diff. Many of the indexes contain identical renderer shells, but each is needed for a direct URL and Git reuses identical blobs. Keep the renderer asset set intact rather than pruning lazy-loaded chunks. Do not also store a zip archive, symbol graph, dependency checkout, or build cache.

Transforming symbol graphs into Markdown would require maintaining the resolution rules for overloads, extensions, and catalog prose. Hosting the archive on a separate site would require another deploy and versioned cross-site links. Neither is needed for the bundled static reference.

## Generate or verify a release

Use an Apple Silicon Mac with macOS 26.6 or later, the active Xcode toolchain recorded in the corresponding provenance file, and the repository's Node.js version. For v0.3.0, the recorded toolchain is Xcode 27.3 (27C47) with Apple Swift 6.4.4. Verify it before generating:

```sh
fnm use
xcodebuild -version
xcrun swift --version
node scripts/generate-docc.mjs v0.3.0 ac74bcd4f06e9d5569d4e934052e25fabe6ef2d3
```

The script fetches only the selected tag into a disposable checkout under `.astro/`, peels the tag, and checks the commit before building. It follows the [framework release script](https://github.com/itssuross/silicord/blob/ac74bcd4f06e9d5569d4e934052e25fabe6ef2d3/Scripts/verify-release.sh) to extract the public library graph with `--skip-synthesized-members`. Only `Silicord.symbols.json` and the existing catalog feed `docc convert`. No credential file is used and no framework executable is run.

DocC uses `--warnings-as-errors`, `--transform-for-static-hosting`, `--hosting-base-path /reference/<version>/`, and `--source-service github` with the canonical checkout path and a commit-pinned `blob/<sha>/` source URL. `DOCC_JSON_PRETTYPRINT=YES` makes JSON key order stable. The generated symbol pages and renderer stay intact; the script writes a small redirect page at the version root because the DocC renderer has no module at its base URL.

The script checks that every graph symbol has a rendered record and each rendered record has a static page at the requested prefix. Source links must point into the pinned library tree. The artifact digest is SHA-256 over newline-delimited JSON pairs of the relative path and that file's SHA-256, sorted by path. The checked-in bytes, including line endings, are preserved by Git, and the website build fails if the digest differs. Running the generation command again for an existing version verifies the regenerated digest without overwriting the artifact. A different Xcode release may produce different output.

To add a release, pass its new tag and full commit SHA, inspect its provenance and generated files, add a version entry to `src/content/docs/reference.md`, and extend the browser checks to cover the new module. Keep all previously published paths and their artifacts intact. Then run:

```sh
npm ci
npm run verify
npm run preview
```

Use the production preview for DocC; Astro dev serves the Starlight content without the post-build reference. Netlify still runs `npm run build` and publishes `dist/`. The production build only needs Node.js and the committed files. It does not download a second artifact, fetch the framework, or invoke Swift or Xcode. Generated Swift symbol filenames can contain colons, so use a filesystem that permits them for checkout and deployment.

See [Swift DocC static hosting](https://swiftlang.github.io/swift-docc-plugin/documentation/swiftdoccplugin/generating-documentation-for-hosting-online/) and [Swift DocC source links](https://www.swift.org/documentation/docc/distributing-documentation-to-other-developers) for the hosting and source service options.
