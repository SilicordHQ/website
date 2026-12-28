# Swift DocC integration for WEB-004

Keep `/reference/` in Starlight as the entry point. Publish the unmodified static DocC output beside it at `/reference/v0.3.0/` and link directly to `/reference/v0.3.0/documentation/silicord/`. The version in the path identifies the symbols independently of the current guides.

| Approach | Maintenance and automation | Source links and versions | Search and static hosting |
| --- | --- | --- | --- |
| Static DocC under a versioned path | Reuse the framework's symbol graph extraction and DocC catalog. Generate one artifact per release; deploy it with the site. No converter to maintain. | DocC can use commit-pinned GitHub source links. Retain old artifacts at immutable paths. | Same origin and no second deployment. Standard DocC output renders content in the browser, so use DocC's own navigation and keep symbol results out of Starlight's Pagefind index. |
| Transform symbol metadata into Starlight pages | A converter must handle symbol routing, overloads, extensions, relationships, links, and catalog prose. Symbol graphs alone are not the full authored reference. | The converter owns stable slugs, collision resolution, source mapping, and version grouping. | Native Starlight styling and unified search are possible, but duplicates across versions need indexing rules. Output can be static. |
| Link to a separately hosted DocC site | Keeps Swift tooling and generated assets out of the website build. Adds another host or deploy lifecycle and the need to coordinate updates. | DocC can retain commit-pinned source links, but the external host must preserve versioned URLs. | Separate search and navigation. Requires a reachable static host and checks for broken or stale cross-site links. |

## Release procedure to implement

1. On supported Apple Silicon hardware with the release's Swift toolchain, use an isolated checkout of the verified framework tag. Reuse the [release script's symbol graph extraction](https://github.com/itssuross/silicord/blob/v0.3.0/Scripts/verify-release.sh) and pass only the Silicord module's graph and DocC catalog to `docc convert`. Do not run live tests or load framework credentials.
2. Use `--transform-for-static-hosting --hosting-base-path /reference/v0.3.0`. Use `--checkout-path` with the canonical checkout path, `--source-service github`, and `--source-service-base-url` with the framework's full GitHub commit URL in `blob/<sha>` form.
3. Stage the generated files with the static site after Starlight's Pagefind step, preserving their subpath, or copy them as a separate release artifact into the same final publish directory. Netlify should publish the assembled `dist/` without running Swift. Do not add a catch-all rewrite for DocC or replace the Starlight reference landing page.
4. Before publishing, serve the assembled directory and check a cold module load, a direct deep symbol URL, assets and JSON under the configured prefix, commit-pinned source links, and the Starlight link to the version. Keep published version paths valid when the landing page advances to another version.

WEB-001 generated an archive from v0.3.0 using Swift 6.4.4, served the module and a direct `DiscordClient` URL under the versioned prefix in Chromium, and checked the symbol's commit-pinned source link in DocC's render data. The archive is about 11 MiB on disk. It is not checked in or part of the website build. The standard generated HTML has an application shell rather than full static symbol text. A unified search pipeline is not part of this recommendation.

References: [Swift DocC distribution and source links](https://www.swift.org/documentation/docc/distributing-documentation-to-other-developers), [DocC static hosting](https://swiftlang.github.io/swift-docc-plugin/documentation/swiftdoccplugin/generating-documentation-for-hosting-online/), and [Starlight search](https://starlight.astro.build/guides/site-search/).
