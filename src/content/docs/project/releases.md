---
title: Versions and changelog
description: Compare released Silicord versions, upgrade requirements, and v0.3.0 platform and API limits.
sidebar:
  order: 1
---

**v0.3.0 is the latest stable release covered here.** The guides and [generated API reference](/reference/) describe that release at [`ac74bcd4`](https://github.com/itssuross/silicord/commit/ac74bcd4f06e9d5569d4e934052e25fabe6ef2d3). Silicord is pre-1.0. Pin the SwiftPM dependency and review both migration notes below if upgrading directly from v0.1.0.

## v0.3.0: Application commands and interactions

Added guild and global management for slash, user, and message commands, along with prepared routing, autocomplete, and immediate or deferred responses. Use [explicit deployment and prepared bindings](/guides/interactions/#bind-and-run-commands); opening or resuming the Gateway does not register commands.

**Upgrade from v0.2.0:** Handle `.interactionCreate` or add an appropriate default branch in exhaustive payload switches. Move any raw `INTERACTION_CREATE` observation handling off `.unknown`. Use `withInteractions` instead of `start()` or `withEvents` for response execution. Observations cannot supply a responder.

[Release notes](https://github.com/itssuross/silicord/releases/tag/v0.3.0) · [Tagged changelog](https://github.com/itssuross/silicord/blob/v0.3.0/CHANGELOG.md)

## v0.2.0: Messages, reactions, and emoji

Added history pagination, edits, bulk deletion, pins, reaction management, and guild and application emoji operations. Typed Gateway delivery expanded to message updates and deletions, reactions, pins, and guild emoji changes.

**Upgrade from v0.1.0:** Update exhaustive payload switches and stop expecting these dispatches in `.unknown`. Treat message updates as partial, preserving omitted values and explicit nulls. Request `.guilds` for guild channel pin updates. See [Gateway intents and payload handling](/guides/gateway/).

[Release notes](https://github.com/itssuross/silicord/releases/tag/v0.2.0) · [Tagged changelog](https://github.com/itssuross/silicord/blob/v0.2.0/CHANGELOG.md)

## v0.1.0: First stable release

Introduced typed Snowflakes, bot-authenticated REST with message operations and rate-limit scheduling, and a Gateway client with heartbeats and Resume. It shipped typed READY, RESUMED, and MESSAGE_CREATE payloads and a runnable ping bot.

[Release notes](https://github.com/itssuross/silicord/releases/tag/v0.1.0) · [Tagged changelog](https://github.com/itssuross/silicord/blob/v0.1.0/CHANGELOG.md)

## Support limits

All three releases require Apple Silicon, macOS 26.6 or later, and Swift 6.4 or later. For v0.3.0, check these boundaries against your use case:

- **Gateway:** One unsharded connection using uncompressed JSON. No session persistence, compression, ETF, or voice. The [event buffer is bounded](/guides/gateway/#detect-event-loss), and Resume cannot recover locally dropped events.
- **REST:** Typed operations cover only a subset of Discord v10. Use [raw routes](/guides/rest/#use-a-raw-route-when-no-typed-helper-exists) for other supported bot REST endpoints as appropriate. Rate-limit state is scoped to a single REST client, not shared across processes.
- **Interactions:** Execution is Gateway-only. Component and modal responses are not supported. Bounded admission and finite response lifetimes mean [overload can cause missed responses](/guides/interaction-responses/#deadlines-and-overload).

These are shipped capabilities and limits, not commitments about a future release.
