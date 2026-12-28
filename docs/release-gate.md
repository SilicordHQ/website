# WEB-006 release gate

**Locally verified. Publication is blocked pending the confirmed HTTPS origin and a smoke test on the actual Netlify deployment.** See the [owner handoff](publishing.md). No production site was created or tested.

## Findings

| Severity | Evidence | Mitigation |
| --- | --- | --- |
| Blocker: production origin and hosting not verified | No hostname was provided. A Netlify production build without `SILICORD_SITE_URL` now fails rather than publishing incorrect metadata. A synthetic production origin passed locally. | Confirm the hostname and HTTPS, set the Production build variable, then check routing, headers, metadata, and Git-based publishing on the actual host. |
| Important non-blocker: seven npm audit records | Five moderate and two high package records remain. The current parent release ranges block the patched leaves. See the [advisory and execution-path review](dependency-audit.md). | Keep Astro's SVG optimizer disabled and untrusted SVG, selector, and feed inputs out of builds. Recheck on compatible upstream releases. |
| Important non-blocker: upstream DocC filter label | In the active desktop filter state, axe reported a visible/accessibility-name mismatch on the renderer's clear button (`.filter__delete-button`). The module landing passed the sampled axe scans. | The filter remains keyboard-editable; clear its text directly. The artifact is unchanged. Recheck the next supported renderer release rather than patching generated bundles. |
| Informational: separate DocC rendering | The renderer requires JavaScript, uses its own theme controls and navigator, and is not in the Starlight Pagefind index or sitemap. | Use the versioned landing and DocC navigator. If JavaScript is unavailable, the Starlight reference links to the tagged Swift source. |
| Informational: scoped browser evidence | Chromium and automated checks cover the stated viewport and interaction samples, not every browser, native zoom mode, or screen reader. | Include real-browser and assistive-technology checks in ongoing accessibility review. Do not infer WCAG conformance. |

## Corrected and checked locally

- Opening Starlight search before its idle-loaded input mounted left focus on the dialog. The native input now takes focus when it appears, and Escape restores focus to the trigger. A browser test holds the search bundle request to reproduce the early activation deterministically.
- The configured 404 emitted a canonical and social URL for `/404/`. It now keeps the stock error layout and HTTP status, has `noindex`, and advertises no canonical or Open Graph URL. Authored pages retain their own titles and descriptions and use Starlight's canonical and sitemap support. Social previews use existing text metadata; no external image is required.
- Chromium checks covered the Starlight skip link, visible focus, search, mobile menu, both themes, code wrapping, links, fragments, and reduced-motion mode. Reviewed reflow at 320 CSS pixels and 640 CSS pixels as a 200%-zoom layout proxy for a 1280-pixel viewport. This is not a native zoom or screen-reader certification. A sampled mobile search target was 32 by 40 CSS pixels.
- DocC browser checks covered the version root, navigation, direct module and symbol URLs, refresh, history, the keyboard-driven navigator filter, source links, and missing routes. The artifact SHA-256 remains the value in `reference-artifacts/v0.3.0/provenance.json`.

An isolated export of the tracked tree passed `npm ci` and `npm run verify` on fnm-managed Node.js 26.15.1 and npm 11.21.3, both without an origin and with a synthetic Netlify production setting. Swift and Xcode commands were blocked in that environment. Both runs reported zero Astro diagnostics and 11 passing browser tests. Simulated preview output omitted canonicals and the sitemap, and the simulated production build without the setting failed.

## Security and delivery

The generated `_headers` is shared with local production preview. It specifies MIME-sniffing protection, a referrer policy, browser feature restrictions, and a same-origin resource CSP that denies framing and plugins. The CSP allows inline code and styles needed by the static renderers and WebAssembly compilation needed by Pagefind. It does not allow general string evaluation. The inline allowance means this is not a strict script-injection defense. Author-controlled content and checked-in renderer files remain trusted inputs.

The site has no upload endpoint, user HTML injection path, analytics, deployed server, or framework credential access. Authored rich content is compiled from the tracked source. DocC bytes are verified before copying. The output scan found no credential patterns, private checkout paths, source map files, or development caches. No unexpected external asset requests were observed during the sampled loads. Test production headers on Netlify before publishing; local preview does not exercise its CDN or TLS.

## Local performance sample

Use the production preview and fresh Chromium contexts. Count same-origin navigation and asset requests through the initial idle state, before typing a search. Sizes below are the response files before HTTP compression; gzip estimates compress each file separately. Three 390-pixel samples used local throttling of 100 ms latency and 4 Mbit/s downstream. The 1440-pixel samples used loopback without throttling.

| Cold page | Requests | Raw files | Estimated gzip | Mobile load event |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 7 | 194 KB | 49 KB | 277 to 302 ms |
| DocC module | 15 | 1.27 MB | 268 KB | 848 to 849 ms |

No non-input layout shifts were observed in these sample windows. These are local measurements, not field Core Web Vitals or Netlify timing. Querying Pagefind loads its search data on demand. DocC fetches the selected topic and navigator rather than the entire archive.

The configured production rehearsal produced 12,221,526 bytes. The output contains about 2.34 MB HTML, 413 KB CSS, and 1.41 MB JavaScript, plus data and assets. The largest individual file is the DocC navigator index (266 KB), followed by the module render data (198 KB) and its documentation script (195 KB). Keep the static host's normal compression and revalidation behavior. Fingerprinted assets can be reused across views; do not cache unversioned HTML as immutable. Check actual response encoding and caching after connection.
