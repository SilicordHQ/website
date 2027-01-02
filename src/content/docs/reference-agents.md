---
title: Documentation for coding agents
description: Find release-pinned Markdown and copy version-aware Silicord instructions into a bot project.
---

Start with the [discovery index](/llms.txt) and select the version in your `Package.resolved`. The [v0.5.0 Markdown index](/reference/v0.5.0/markdown/index.md) links to individual guides and grouped API declarations. The [consolidated v0.5.0 Markdown](/reference/v0.5.0/llms-full.txt) contains the guides and an API catalog, not a second copy of the declarations. [Latest stable consolidated Markdown](/llms-full.txt) follows the current release. For older versions without Markdown, use the [versioned DocC or pinned source](/reference/).

## Add to your project's AGENTS.md

Copy this snippet. Replace the placeholder with your documentation origin and commit the result to your bot project.

```markdown
### Silicord

- Check Package.resolved for the installed Silicord version and revision. Open
  <SILICORD_DOCS_ORIGIN>/llms.txt explicitly and choose that version's references.
  If it has no Markdown, use its versioned DocC or source at the resolved commit.
- Read targeted reference pages before loading consolidated documentation.
  Verify Swift signatures, overloads, required permissions, role hierarchy, and
  privileged intents against the matching reference and Discord's endpoint docs.
- For v0.5.0, target Apple Silicon (arm64), macOS 26.6 or later, and Swift 6.4
  or later. For another version, use that release's exact platform constraints.
- Do not invent unsupported APIs or infer Discord support from a type or intent.
  Use a documented raw route only when appropriate. Do not add a documentation
  dependency to Package.swift.
```
