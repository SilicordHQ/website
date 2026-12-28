# Silicord website

The documentation site for [Silicord](https://github.com/itssuross/silicord), a Swift library for Discord bots on Apple Silicon. The initial content covers [v0.3.0](https://github.com/itssuross/silicord/releases/tag/v0.3.0) at `ac74bcd4f06e9d5569d4e934052e25fabe6ef2d3`. The framework and website are maintained in separate repositories.

## Local development

Use the Node.js version in `.node-version` and the npm version in `package.json`.

```sh
npm ci
export ASTRO_TELEMETRY_DISABLED=1
npm run dev
```

Install Chromium once for the local browser checks, then run the full verification:

```sh
npx playwright install chromium
npm run verify
```

Verification runs Astro type checking, a production build, internal page and fragment checks, automated accessibility scans in both themes, and a mobile navigation and search smoke test. Use `npm ls --depth=0` and `npm audit` to inspect dependencies, and `du -sh dist dist/pagefind dist/_astro` to inspect output. Browser checks do not replace a manual accessibility review.

## Site structure

`src/content/docs/` contains the homepage, documentation landing, and Markdown guides. The sidebar uses an explicit entry order for onboarding and auto-generated groups for guides and project information. `/reference/` is the stable entry point for API reference material. See [the DocC decision](docs/docc-integration.md) for the proposed generated reference layout.

Starlight provides navigation, Pagefind search, theme switching, and syntax-highlighted code blocks. The site uses system fonts and no analytics, runtime backend, or framework credentials.

## Static hosting

[Astro](https://docs.astro.build/en/guides/deploy/netlify/) and [Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/) support static Astro sites without a server adapter. `netlify.toml` builds with `npm run build` and publishes `dist/`. No Netlify site has been configured for WEB-001. When the production URL is known, set Astro's `site` option to enable a sitemap and absolute canonical and social URLs. The sitemap integration currently skips generation.

The website is licensed under [MIT](LICENSE).
