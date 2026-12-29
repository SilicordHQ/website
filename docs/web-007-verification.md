# WEB-007 release evidence

Framework release: [v0.4.0](https://github.com/itssuross/silicord/releases/tag/v0.4.0), peeled commit `51109908a048833a21a028fd79ecbb7cf58205e4`. The framework checkout and Discord credentials were not used or changed by the website build.

## Artifacts

| Artifact | Files | Bytes | Tree SHA-256 |
| --- | ---: | ---: | --- |
| v0.4.0 DocC | 3,633 | 18,382,619 | `e1c78a90f8c682f285635dbfb8974273059a187b6fa35858f0a614c494b86f3c` |
| v0.4.0 Markdown | 223 | 940,793 | `84521a93fcecd9fb23ed3c09522862a853d7f790c8276bff6631f2d8efea33d0` |
| v0.3.0 DocC (unchanged) | 2,084 | 10,690,479 | `fa564e80049858669dfb2b420abea815baf4ff99de218413eb26659809d7a29d` |

Two fresh tagged generations produced identical v0.4.0 digests on arm64 macOS 26.7.5, Xcode 27.3 (27C47), and Swift 6.4.4. Every one of the 1,790 public graph symbols has a DocC render record, static page, and corresponding Markdown declaration. All 1,730 emitted source links target a valid file and line range in the pinned release tree. The Markdown groups preserve declaration fragments, including overloads and defaults, and include available source comments. Symbols without their own DocC source link remain discoverable through DocC and the pinned release tree.

The Markdown index covers 12 guides and 209 API groups. The median API group is 2,692 bytes; the largest is 22,026 bytes. The consolidated file is 89,817 bytes (26,139 bytes using local gzip), with byte SHA-256 `aa4978735ab21e13e16f92bff8db61761ba71f8d91e49329e0b872b51bd68e1b`. It combines guides and an API catalog, not every declaration, so reading a single endpoint group is usually much cheaper than loading the entire file. The discovery index is 1,700 bytes. The production-context build output is about 31.7 MB before compression.

## Verification

- fnm Node 26.15.1, npm 11.21.3: `npm ci` and `npm run verify` passed with the production origin, zero Astro diagnostics, and 14 Chromium tests. The release gate covers Astro diagnostics and static output, both DocC versions, direct symbol navigation and refresh, 404s, version pins, Markdown and source consistency, local search, keyboard navigation, themes, layout at narrow and wide widths, sampled axe scans, canonical metadata, and preview security headers.
- A fresh SwiftPM consumer used the published installation manifest and compiled all eight Swift example blocks from the guides with warnings as errors. Its lockfile resolved 0.4.0 to the pinned commit. This is a compile check on Apple Silicon, not execution against Discord or a macOS 26.6 runtime test.
- The output scan checked local Markdown link targets and looked for private checkout paths, credential patterns, source maps, archives, and build cache files. No matches for unintended artifacts or credential patterns were found. The tagged framework qualification remains the source for [live Discord coverage](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Docs/ReleaseVerification.md#dedicated-live-verification).
- `npm audit` still reports five moderate and two high package records. See [dependency audit](dependency-audit.md) for the affected paths and advisories. No incompatible changes or overrides were applied.
