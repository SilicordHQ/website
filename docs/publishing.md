# Netlify Git publication

The site is built from Git on Netlify. No token or framework credential is needed to build the site. The following settings describe the expected configuration for an initial setup, not steps to repeat for each release.

## Configure the site

1. In Netlify, import [SilicordHQ/website](https://github.com/SilicordHQ/website) from GitHub. Choose `main` as the production branch, use the repository root as the base directory, and leave the package directory unset. Keep `npm run build` as the build command and `dist` as the publish directory.
2. Confirm the public hostname assigned to this project, or attach the intended custom domain. Verify any custom DNS configuration and that Netlify can serve the intended hostname over HTTPS. Do not assume a particular `netlify.app` subdomain is available.
3. Set the **builds** environment variable `SILICORD_SITE_URL` for the **Production** context to that confirmed HTTPS origin. Use the origin only, with no path, query, fragment, or credentials. For example, `https://docs.example.test` illustrates the format but is not a deployment value. If an initial Git-triggered build runs before the variable is set, it fails deliberately; retry the production build after setting it.
4. Keep Git-triggered builds and automatic publishing enabled for `main`. Netlify reads Node.js 26.15.1 from `.node-version` and npm 11.21.3 from `NPM_VERSION` in `netlify.toml`. It does not use fnm on the build host, run Swift, or need a server adapter, GitHub Actions, or an artifact download.

The explicit origin enables Starlight's canonical, Open Graph URL, and sitemap output. The build never uses Netlify's `URL`, `DEPLOY_URL`, or `DEPLOY_PRIME_URL` as an origin. Local builds work without it, and non-production Netlify builds omit production metadata. Those builds produce a robots file that disallows crawling instead of advertising a sitemap. The DocC files are versioned, copied after indexing, and not listed as Starlight pages.

## Publish a documentation release

Follow the [reference generation workflow](docc-integration.md) and commit the checked-in artifacts for the new version. Run `npm ci` and `npm run verify` through fnm, then push the verified commit to `main`. The build uses the checked-in artifacts and publishes static files. Do not rerun generation on Netlify or replace historical references. Confirm the exact commit in the deploy record and use the confirmed production origin for the following smoke checks. A successful push is not proof that Netlify built or published it.

## Verify the real deployment

- Confirm the deploy came from the expected `main` commit. Check that HTTP redirects to HTTPS and that the certificate and public hostname match. Open the homepage, `/installation/`, `/architecture/`, and `/reference/`. Check both themes, keyboard search, and a mobile documentation page.
- Check that `/reference/v0.5.0/`, `/reference/v0.4.0/`, and `/reference/v0.3.0/` redirect to their modules. Open and refresh `/reference/v0.3.0/documentation/silicord/discordclient/` and the same URL without the final slash. Follow a symbol and its pinned source link. Missing guide and symbol routes must return HTTP 404 without returning the module or homepage. Do not add a catch-all rewrite.
- Fetch `/llms.txt`, `/llms-full.txt`, and the latest versioned Markdown index and one API page. Compare the bytes of the latest and version-specific consolidated files, and follow one pinned source and one direct DocC link from the API page. Check that unknown Markdown and symbol paths return 404.
- Confirm `/robots.txt`, `/sitemap-index.xml`, and its child sitemap use the confirmed hostname. Inspect an authored page for a single matching canonical and Open Graph URL. Check that the sitemap excludes error pages and DocC shells.
- Compare response headers on an authored page and a DocC symbol with the generated `dist/_headers`. In browser developer tools, check for policy violations, failed assets, mixed content, or unexpected external requests. Confirm compression for a sizeable text asset and inspect live cache-control behavior. Do not enable HTML/script injection or bundling options without repeating the checks.
- Verify that a subsequent authorized push to `main` starts a production build and is automatically published. If a deploy regresses, [publish a known-good earlier deploy](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/), pause automatic publishing if needed to avoid overwriting the rollback, then fix the repository or build setting before resuming. Roll back only to an artifact with the correct origin.

References: [Netlify Astro configuration](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/), [build environment variables](https://docs.netlify.com/build/configure-builds/environment-variables/), [static directory-index routing](https://docs.netlify.com/resources/troubleshooting/request-chain/), and [custom headers](https://docs.netlify.com/manage/routing/headers/).
