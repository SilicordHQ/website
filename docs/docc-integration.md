# Versioned Swift DocC and Markdown references

The Starlight landing page is `/reference/`. Each released API has its own static tree, such as `/reference/v0.3.0/`. That version root redirects to the module page at `/reference/v0.3.0/documentation/silicord/`. Each symbol has its own generated directory index and render JSON. DocC navigation uses URLs without a trailing slash. Astro preview accepts both forms, as a directory-index host does. The host needs no catch-all rewrite.

## Artifact distribution

Each generated tree is committed at `reference-artifacts/<version>/site/`, alongside a `provenance.json` that records the exact source revision, build toolchain, symbol counts, and SHA-256. A clean checkout is sufficient. The build verifies the tree and copies it to `dist/reference/<version>/` after Starlight builds the Pagefind index. The files never enter the Starlight content collection. Pagefind searches the guides and the reference landing page; use DocC's own navigator inside the reference. DocC needs JavaScript to render its pages.

A versioned GitHub release archive would reduce the number of tracked files, but would add a download and extraction step, another availability dependency, and digest pinning across two publication steps. The generated tree is small enough to keep in Git. Storing the directory indexes directly also exposes route and data changes in a diff. Many of the indexes contain identical renderer shells, but each is needed for a direct URL and Git reuses identical blobs. Keep the renderer asset set intact rather than pruning lazy-loaded chunks. Do not also store a zip archive, symbol graph, dependency checkout, or build cache.

Starting with v0.4.0, the same generation run commits a separate `agent/` tree with immutable guide snapshots, grouped API pages, and `llms-full.txt`. The converter reads public declarations and doc comments from the package's symbol graph, then matches each precise symbol ID to DocC for its disambiguated route and source link. It groups members by type and splits REST client extensions by source file. The symbol graph itself is not committed. The consolidated file contains guides and links to the whole API catalog, not a second inline copy of every declaration. The build validates the Markdown digest and copies the tree beside the version's DocC. It writes `/llms.txt` and serves the stable consolidated text at `/llms-full.txt` with canonical repository URLs. Versioned files retain their original URLs and bytes.

## Generate or verify a release

Use an Apple Silicon Mac with macOS 26.6 or later, the active Xcode toolchain recorded in the corresponding provenance file, and the repository's Node.js version. For v0.3.0 and v0.4.0, the recorded toolchain is Xcode 27.3 (27C47) with Apple Swift 6.4.4. To reproduce the v0.4.0 Markdown digest, use the guide inputs from website commit `8708788` in a disposable checkout. Verify the toolchain before generating:

```sh
fnm use
xcodebuild -version
xcrun swift --version
node scripts/generate-docc.mjs v0.5.0 f6c095426d717f9044f0deecb4c5dbc91ccc6904
```

The script fetches only the selected tag from `SilicordHQ/silicord` into a disposable checkout under `.astro/`, peels the tag, and checks the commit before building. It follows the [framework release script](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Scripts/verify-release.sh) to extract the public library graph with `--skip-synthesized-members`. Only `Silicord.symbols.json` and the existing catalog feed `docc convert`. No credential file is used and no framework executable is run.

DocC uses `--warnings-as-errors`, `--transform-for-static-hosting`, `--hosting-base-path /reference/<version>/`, and `--source-service github` with the canonical checkout path and a commit-pinned `blob/<sha>/` source URL. New versions use the organization repository for source links. Regenerating v0.3.0 and v0.4.0 uses their original source-link base to reproduce the recorded digests. `DOCC_JSON_PRETTYPRINT=YES` makes JSON key order stable. The generated symbol pages and renderer stay intact; the script writes a small redirect page at the version root because the DocC renderer has no module at its base URL.

The script checks that every graph symbol has a rendered record and each rendered record has a static page at the requested prefix. Source links must point to existing files and line ranges in the pinned library tree. The artifact digest is SHA-256 over newline-delimited JSON pairs of the relative path and that file's SHA-256, sorted by path. The checked-in bytes, including line endings, are preserved by Git, and the website build fails if the digest differs. Running the generation command again for an existing version verifies the regenerated digest without overwriting the artifact. A different Xcode release may produce different output.

To add a release:

1. Update the current guides, exact installation pin, release history, and reference landing page from the published tag. Keep older reference links intact. Check the guide list in `scripts/generate-reference-markdown.mjs` and update `stableRelease` and its discovery text in `scripts/docc-artifacts.mjs`.
2. Pass the new tag and full commit SHA to the generator. Inspect both artifacts, repeat the command to confirm both digests, and extend the browser checks to cover the new release. Never overwrite a published version. To reproduce historical Markdown, use the website source revision that published its guide snapshots and the recorded toolchain. Current guides intentionally advance independently.
3. Run the release checks, review the current audit, and push only the verified website changes to the configured production branch:

```sh
npm ci
npm run verify
npm run preview
```

Use the production preview for DocC; Astro dev serves the Starlight content without the post-build reference. Netlify still runs `npm run build` and publishes `dist/`. The production build only needs Node.js and the committed files. It does not download a second artifact, fetch the framework, or invoke Swift or Xcode. Generated Swift symbol filenames can contain colons, so use a filesystem that permits them for checkout and deployment.

See [Swift DocC static hosting](https://swiftlang.github.io/swift-docc-plugin/documentation/swiftdoccplugin/generating-documentation-for-hosting-online/) and [Swift DocC source links](https://www.swift.org/documentation/docc/distributing-documentation-to-other-developers) for the hosting and source service options.
