# Website dependency audit

WEB-006 rechecked the locked tree, current npm release manifests, and the non-forced audit dry run. No compatible updates were available in the current Astro and SVGO dependency chain. The current lockfile produces seven affected package records: five moderate and two high. These are not seven distinct advisories. The two packages with direct advisories account for nine advisory IDs; npm also marks the packages that depend on them.

WEB-007 reran `npm audit` on the unchanged lockfile. It reported the same seven package records and nine direct advisory IDs. Its fix recommendations still require out-of-range changes; no dependency change was applied.

## Affected dependency paths

- `astro@7.5.3 → svgo@4.1.0 → css-what@7.0.0`
- `astro@7.5.3 → svgo@4.1.0 → css-select@6.0.0 → css-what@7.0.0 / domutils@3.2.2`
- `@astrojs/starlight@0.43.4` and its `@astrojs/mdx@8.2.1` dependency both resolve the same Astro installation, so npm reports them as affected too.

| Package | Advisory | Severity | Affected versions | First patched |
| --- | --- | --- | --- | --- |
| css-what | [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), selector escaping | Moderate | `>=3.0.0 <8.1.0` | 8.1.0 |
| css-what | [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), selector parsing | Moderate | `>=2.0.0 <8.1.0` | 8.1.0 |
| css-what | [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff), selector serialization | Moderate | `>=3.0.0 <8.1.0` | 8.1.0 |
| domutils | [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), node-set pruning | High | `>=1.3.0 <=4.0.2` | 4.1.0 |
| domutils | [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w), tree traversal | Moderate | `>=3.1.0 <=4.0.2` | 4.1.0 |
| domutils | [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), text extraction | Moderate | `>=1.1.0 <=4.0.2` | 4.1.0 |
| domutils | [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), node lookup | Moderate | `>=1.0.0 <=4.0.2` | 4.1.0 |
| domutils | [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp), node ordering | Moderate | `>=1.5.0 <=4.0.2` | 4.1.0 |
| domutils | [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr), feed extraction | High | `>=2.8.0 <=4.0.2` | 4.1.0 |

## Compatibility and exposure

The patched leaves are published, but the compatible parent releases do not resolve them. Astro 7.5.3 uses SVGO `^4.1.0`; [SVGO 4.1.0](https://github.com/svg/svgo/blob/v4.1.0/package.json) requires css-select 6 and css-what 7. css-select 6 requires domutils 3 and css-what 7. css-select 7 can use both patched versions, but it is outside SVGO's supported range and only addresses the selector package's branch, not SVGO's direct css-what dependency. The non-forced npm audit dry run proposed no changes. The forced recommendation would downgrade Astro and Starlight outside the current ranges, so no override or downgrade was applied.

- **Local development and production build:** Astro imports SVGO lazily from its opt-in SVG optimizer. If enabled, imported SVGs and their CSS can reach selector parsing during development transforms or production builds. SVGO uses its own SVG tree adapter for selection, rather than css-select's default domutils adapter. This site does not enable the optimizer, import user SVG input, parse feeds, or process remote assets. Existing raster branding and Starlight's inline icons do not require this optimizer. Reviewed source changes are still build inputs; introducing an optimizer or other consumer could make malformed input affect the build, not just the browser.
- **Deployed site:** `dist/` contains prerendered pages and browser assets, not a server with Astro or SVGO installed. The site has no upload or selector-processing endpoint. Pagefind queries do not go through the Node SVG optimizer. No browser execution path to these affected packages was identified.

Keep the optimizer disabled and remote or unreviewed SVG, selector, and feed inputs out of the build. Review dependencies and assets before building untrusted contributions, and do not expose secrets to those builds. Recheck when Astro or SVGO publishes a compatible dependency update, then run `npm ci`, `npm run verify`, and `npm audit` against the updated lockfile.
