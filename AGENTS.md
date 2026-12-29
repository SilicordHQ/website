# Silicord website engineering agreements

- Keep the Astro Starlight site separate from the framework. Do not read the framework's local `.env`, require Discord credentials, or modify the framework while maintaining the site.
- Check framework claims against tagged source, release notes, and verification records. State platform and version requirements, distinguish measured results from guarantees, and do not document proposed functionality as shipped.
- Use concise, natural technical prose without em dashes, marketing filler, or exaggerated claims. Keep examples focused and public API documentation concise and useful.
- In every maintained source language, keep implementation comments minimal and limited to non-obvious technical information. No decorative separators, redundant commentary, or commented-out code. Apply the style to new or changed code without unrelated cleanup.
- Prefer Starlight's native components, static output, system fonts, and local search. Check both themes, keyboard access, and narrow layouts. Add dependencies or external services only for a concrete need.
- Use npm and commit its lockfile. Run affected checks before publishing; use `npm run verify` for site changes. Do not add hosted CI or deploy without authorization.

## Storage maintenance

- Remove temporary mission scripts, diagnostics, and experiments at mission close. Inspect storage at meaningful milestones with `du -k -d 1 .`.
- After completed website workstreams, remove disposable output such as `dist/` and Playwright results once required evidence is retained. Remove `node_modules/` when no longer needed; restore it with `npm ci`. Preserve incremental caches during active work unless storage pressure warrants removal.
- Review exact targets before deletion. Confirm each is regenerable, untracked (`git ls-files -- <path>` returns nothing), physically inside the repository, and idle (check build processes and open files). Reject unexpected symlinks and paths outside the repository; do not follow symlinks during deletion. Use explicit paths and required approvals, never blanket Git cleanup.
- Preserve tracked files (including versioned DocC), Git metadata, credentials and environment files, lockfiles, uncommitted work, required verification evidence, non-regenerable files, and global caches and toolchains.
