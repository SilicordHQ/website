# Silicord website

The documentation site for [Silicord](https://github.com/SilicordHQ/silicord), a Swift library for Discord bots on Apple Silicon. The current guides cover [v0.4.0](https://github.com/SilicordHQ/silicord/releases/tag/v0.4.0). The initial content covered [v0.3.0](https://github.com/SilicordHQ/silicord/releases/tag/v0.3.0) at `ac74bcd4f06e9d5569d4e934052e25fabe6ef2d3`. The framework and website are maintained in separate repositories.

[Live documentation](https://silicord.netlify.app/) · [Discord community](https://discord.gg/Pe9BpwgtZr) · [Examples](https://github.com/SilicordHQ/examples) · [Bot template](https://github.com/SilicordHQ/bot-template) · [Community bot](https://github.com/SilicordHQ/community-bot)

## Local development

The Node.js pin is `.node-version` (26.15.1). In a shell already initialized for fnm, select the repository pin and verify Node.js and npm before installing. The npm version is 11.21.3, pinned in `package.json` and `netlify.toml`.

```sh
fnm use
node --version
npm --version
npm ci
export ASTRO_TELEMETRY_DISABLED=1
npm run dev
```

Install Chromium once for the local browser checks, then run the full verification:

```sh
npx playwright install chromium
npm run verify
npm audit
```

Verification runs Astro type checking, a production build, and Chromium checks for internal links, responsive layout, code wrapping, navigation, keyboard search, both Starlight themes, and direct DocC URLs. Automated accessibility checks do not establish full compliance. See the [dependency audit](docs/dependency-audit.md) for the remaining findings. Use `du -sh dist dist/pagefind dist/_astro` to inspect output.

## Site structure

`src/content/docs/` contains the homepage, documentation landing, and Markdown guides. The sidebar separates getting started, fundamentals, guides, API reference, and project information. Guide order is explicit; add new guide entries in `astro.config.mjs` without changing existing routes. Project pages are generated from their directory. `/reference/` is the stable entry point for API reference material. See [Swift DocC integration](docs/docc-integration.md) for the versioned artifact, regeneration steps, and production preview.

Starlight provides navigation, Pagefind search, theme switching, and syntax-highlighted code blocks. The site uses system fonts and no analytics, runtime backend, or framework credentials.

## Static hosting

[Astro](https://docs.astro.build/en/guides/deploy/netlify/) and [Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/) support static Astro sites without a server adapter. `netlify.toml` builds with `npm run build` and publishes `dist/`. For Git-based deployment, [Netlify reads `.node-version` and `NPM_VERSION`](https://docs.netlify.com/build/configure-builds/manage-dependencies/) and uses npm with the committed `package-lock.json`. It does not need fnm. Once the owner connects the site, choose `main` as the production branch and retain these repository pins. Before the first production build, set `SILICORD_SITE_URL` to the confirmed public HTTPS origin. See the [Netlify handoff](docs/publishing.md) and [release gate](docs/release-gate.md).

The website is licensed under [MIT](LICENSE).
