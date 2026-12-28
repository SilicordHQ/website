# Silicord website engineering agreements

- Keep this repository separate from the framework. Do not read its local `.env`, require Discord credentials, or modify the framework while maintaining the site.
- Check framework claims against tagged source, release notes, and verification records. State platform and version requirements; distinguish measured results from guarantees. Do not document proposed functionality as shipped.
- Use concise, natural technical English without em dashes, marketing filler, or exaggerated claims. Keep code examples focused. Preserve comments that explain a non-obvious constraint.
- Prefer Starlight's native components, static output, system fonts, and local search. Check both themes, keyboard access, and narrow layouts. Add dependencies or external services only for a concrete need.
- Use npm and commit its lockfile. Run the affected local checks before publishing; use `npm run verify` for site changes. Do not add hosted CI or deploy without authorization.
- Keep changes scoped, preserve existing work, and report checks actually run and any remaining limitations.
