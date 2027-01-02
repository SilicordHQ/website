# Versions and changelog

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

**v0.5.0 is the latest stable release.** The guides and [API reference](/reference/v0.5.0/markdown/index.md) cover the release at [`f6c09542`](https://github.com/SilicordHQ/silicord/commit/f6c095426d717f9044f0deecb4c5dbc91ccc6904). Silicord is pre-1.0. Pin the SwiftPM dependency and read the migration notes for each release you skipped.

## v0.5.0: Rich messages

[Send and edit embeds](/reference/v0.5.0/markdown/guides/rich-messages.md) in channel messages, immediate replies and follow-ups. A deferred response can now be completed with an embed alone. After Discord accepts that edit, a follow-up creates a separate message. Mention parsing stays off by default.

Received messages expose typed embeds, attachment metadata and optional flags. Unknown flag bits and embed types are preserved. REST and interaction requests now share a release-versioned User-Agent.

**Upgrade from v0.4.0:** Keep existing text calls and Gateway switches. Message equality now includes the received rich fields. Check [decoding and buffering costs](/reference/v0.5.0/markdown/guides/verification.md) if you process large message streams.

[Release notes](https://github.com/SilicordHQ/silicord/releases/tag/v0.5.0) · [Tagged changelog](https://github.com/SilicordHQ/silicord/blob/v0.5.0/CHANGELOG.md)

## v0.4.0: Guild resources and threads

Added typed [guild, channel, member, role, and thread operations](/reference/v0.5.0/markdown/guides/guild-resources.md) and [18 typed Gateway cases](/reference/v0.5.0/markdown/guides/gateway.md#guild-resource-dispatches). The existing channel lookup, numeric type, and shared channel fields remain available.

**Upgrade from v0.3.0:** Update exhaustive switches on `DiscordGatewayEvent.Payload` to handle the 18 cases or add an appropriate default. Move handlers for those dispatch names out of `.unknown`; a recognized but undecodable dispatch is `.malformed`. Do not treat partial or temporarily unavailable resources as complete snapshots or deletions. Check each operation's permissions and intents before changing the bot's grants.

[Release notes](https://github.com/SilicordHQ/silicord/releases/tag/v0.4.0) · [Tagged changelog](https://github.com/SilicordHQ/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/CHANGELOG.md)

## v0.3.0: Application commands and interactions

Added guild and global management for slash, user, and message commands, along with prepared routing, autocomplete, and immediate or deferred responses. Use [explicit deployment and prepared bindings](/reference/v0.5.0/markdown/guides/interactions.md#bind-and-run-commands); opening or resuming the Gateway does not register commands.

**Upgrade from v0.2.0:** Handle `.interactionCreate` or add an appropriate default branch in exhaustive payload switches. Move any raw `INTERACTION_CREATE` observation handling off `.unknown`. Use `withInteractions` instead of `start()` or `withEvents` for response execution. Observations cannot supply a responder.

[Release notes](https://github.com/SilicordHQ/silicord/releases/tag/v0.3.0) · [Tagged changelog](https://github.com/SilicordHQ/silicord/blob/v0.3.0/CHANGELOG.md)

## v0.2.0: Messages, reactions, and emoji

Added history pagination, edits, bulk deletion, pins, reaction management, and guild and application emoji operations. Typed Gateway delivery expanded to message updates and deletions, reactions, pins, and guild emoji changes.

**Upgrade from v0.1.0:** Update exhaustive payload switches and stop expecting these dispatches in `.unknown`. Treat message updates as partial, preserving omitted values and explicit nulls. Request `.guilds` for guild channel pin updates. See [Gateway intents and payload handling](/reference/v0.5.0/markdown/guides/gateway.md).

[Release notes](https://github.com/SilicordHQ/silicord/releases/tag/v0.2.0) · [Tagged changelog](https://github.com/SilicordHQ/silicord/blob/v0.2.0/CHANGELOG.md)

## v0.1.0: First stable release

Introduced typed Snowflakes, bot-authenticated REST with message operations and rate-limit scheduling, and a Gateway client with heartbeats and Resume. It shipped typed READY, RESUMED, and MESSAGE_CREATE payloads and a runnable ping bot.

[Release notes](https://github.com/SilicordHQ/silicord/releases/tag/v0.1.0) · [Tagged changelog](https://github.com/SilicordHQ/silicord/blob/v0.1.0/CHANGELOG.md)

## Support limits

All listed releases require Apple Silicon, macOS 26.6 or later, and Swift 6.4 or later. The macOS 26.6 floor was build-verified only. Runtime checks for v0.5.0 used macOS 27.3.1.

- **Gateway:** One unsharded connection using uncompressed JSON. No session persistence, compression, ETF, or voice. The [event buffer is bounded](/reference/v0.5.0/markdown/guides/gateway.md#detect-event-loss), and Resume cannot recover locally dropped events.
- **REST:** Typed operations cover only a subset of Discord v10. Use [raw routes](/reference/v0.5.0/markdown/guides/rest.md#use-a-raw-route-when-no-typed-helper-exists) for other supported bot REST endpoints as appropriate. Rate-limit state is scoped to a single REST client, not shared across processes.
- **Messages:** No typed file uploads, multipart transport, or message components. Reading attachment metadata does not download files.
- **Interactions:** Execution is Gateway-only. Component and modal responses are not supported. Bounded admission and finite response lifetimes mean [overload can cause missed responses](/reference/v0.5.0/markdown/guides/interaction-responses.md#deadlines-and-overload).

These are shipped capabilities and limits, not commitments about a future release.
