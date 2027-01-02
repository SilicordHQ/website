# Commands and interactions

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

Application commands have two separate lifecycles: registration makes a command available in Discord, and a running interaction handler responds when someone invokes it. Start with the [tagged slash bot](/reference/v0.5.0/markdown/guides/examples.md#slash-commands) if you want to try both lifecycles before building your own routing.

## Define commands

`DiscordApplicationCommandDefinition` represents a slash (`.chatInput`), user (`.user`), or message (`.message`) command. Slash commands take arguments. User and message commands appear in context menus and target the selected user or message.

A slash definition can have leaf arguments (`.arguments`) or branches (`.branches`), not both at the same level. A branch is a subcommand or a named group of subcommands. Arguments belong on the invocable leaf, with required arguments before optional ones. String, integer, and number arguments can use fixed choices or autocomplete; other option types cannot. See the [Discord command structure](https://docs.discord.com/developers/interactions/application-commands#application-command-object).

Silicord validates definition shapes and many field constraints before a write, including name and localization rules, text lengths, option order and shapes, and configured bounds. Discord decides installation eligibility, available creation quota, how numeric choices contribute to its size budget, and whether a patch is valid when combined with unchanged fields.

## Manage registered commands

Call `client.rest.applicationCommands(for: applicationID)` with the application's ID from the Developer Portal, not the bot user's ID. Choose `.guild(guildID)` for a test server or `.global` for global registration. Guild changes are available immediately in that guild; global changes may take time to reach users. A global command can be invoked inside a guild. Its **registration scope** remains global; the invocation's guild is contextual data, not a routing substitute.

- Use `list(in:withLocalizations:)` and `get(_:in:)` to read server records. A `DiscordApplicationCommand` is not a writable definition.
- Use `upsert(_:in:)` to create or replace a command of the same name and kind in the selected scope. Use `edit(_:in:with:)` for an ID-targeted `DiscordApplicationCommandPatch`. Omission keeps a field unchanged, null clears nullable fields, and supplied arrays or dictionaries replace the existing values. Installation types and invocation contexts are global-write settings.
- Use `delete(_:in:)` to remove one command. Renaming or deleting may remove its permission overrides. The bot API can read guild command overrides with `permissions`; it cannot write them.
- `bulkOverwrite(in:with:)` replaces the **entire** scope, including other command kinds. An empty list deletes everything in that scope. It is not a merge and is not part of normal startup.

## Bind and run commands

A `DiscordCommandRouter` maps definitions to handlers. Add one slash route per invocable path: `[]` for a flat command, `["subcommand"]` for a direct subcommand, or `["group", "subcommand"]` for a grouped leaf. Use canonical names for paths and autocomplete keys. Context-menu routes use `.user` and `.message` handlers instead of slash paths.

`router.deploy(using:in:)` explicitly upserts definitions in order in one scope. It does not delete unrelated commands. If deployment fails partway through, `DiscordCommandDeploymentError.completed.registrations` contains the confirmed bindings. Prior writes are not rolled back; a failed or cancelled HTTP operation may still have changed Discord. List the affected scope and compare records with the intended definitions before deciding what to retry.

Alternatively, `prepare(registrations:)` binds existing IDs without an HTTP request. Create registrations from matching server records with `DiscordCommandRegistration.init?`, or store confirmed bindings from deployment. Preparation can bind a subset or combine scopes. Unbound IDs will not execute. Start the bot with `withInteractions(prepared)`, not `start()` or `withEvents`. The library neither fetches nor deploys during startup, READY, Resume, or reconnect. An application can make deliberate REST reads before starting execution, as the tagged example does.

The following functions belong in a Swift target that imports Silicord. Supply a client configured for [Gateway interactions](/reference/v0.5.0/markdown/guides/bot-setup.md) and the application ID. Call `deployStatusCommand` only as a deliberate test-guild write, retain the returned registrations, and pass them to `runStatusCommand` in a separate execution step with a fresh Gateway. Invoke `/silicord-status bot check` in the test guild to get an ephemeral reply. Keep the execution task cancellable. This excerpt does not provide a CLI or persist registrations; the [tagged example](/reference/v0.5.0/markdown/guides/examples.md#slash-commands) shows a separate deploy command and looks up bindings on each execution run.

```swift
import Silicord

func makeStatusRouter(applicationID: ApplicationID) throws -> DiscordCommandRouter {
    let check = DiscordSubcommand(
        name: .init("check"), description: .init("Check the bot's status")
    )
    let group = DiscordCommandBranch.group(
        name: .init("bot"), description: .init("Bot status"), subcommands: [check]
    )
    let definition = DiscordApplicationCommandDefinition(
        .chatInput(description: .init("Check Silicord status"), options: .branches([group])),
        name: .init("silicord-status")
    )
    return try DiscordCommandRouter(applicationID: applicationID, routes: [
        .slash(definition, handlers: [
            .init(path: ["bot", "check"]) { _, _, responder in
                _ = try await responder.reply("The bot is running.", visibility: .ephemeral)
            }
        ])
    ])
}

func deployStatusCommand(
    rest: DiscordRESTClient, applicationID: ApplicationID, guild: GuildID
) async throws -> [DiscordCommandRegistration] {
    let router = try makeStatusRouter(applicationID: applicationID)
    let deployed = try await router.deploy(using: rest, in: .guild(guild))
    return deployed.registrations
}

func runStatusCommand(
    client: DiscordClient, applicationID: ApplicationID,
    registrations: [DiscordCommandRegistration]
) async throws {
    let router = try makeStatusRouter(applicationID: applicationID)
    let prepared = try router.prepare(registrations: registrations)
    try await client.withInteractions(prepared)
}
```

The prepared router checks application and registered command IDs, command kind, registration scope, canonical name, and branch path. It rejects missing required, duplicate, unknown, unsupported, or mistyped arguments before calling business logic. Slash handlers receive typed `DiscordCommandArguments` keyed by canonical name. A typed ID may have no corresponding entry in the invocation's resolved data. Resolved users, members, channels, roles, messages, or attachments can be partial, and the library does not fetch missing records.

Use `withInteractions(DiscordInteractionHandlers(...))` for low-level typed handlers when you want to route and validate on your own. Continue to [Interaction responses](/reference/v0.5.0/markdown/guides/interaction-responses.md) for acknowledgment and autocomplete, or [Rich messages](/reference/v0.5.0/markdown/guides/rich-messages.md#reply-to-an-interaction) for embeds in replies and follow-ups.

## Observe interactions without executing them

The public Gateway stream emits `.interactionCreate(let observation)`, not raw `.unknown`, for slash, user, message, and autocomplete interactions. The invocation guild and caller can differ from the registration scope and the authorizing installation owner. Unsupported interaction variants and malformed bodies expose only safely decoded identifiers and type codes. Observations do not expose tokens or provide responders. Update exhaustive Gateway payload switches when upgrading from an older release.

With `withInteractions`, an optional `observe:` closure can consume ordinary dispatches from `session.events` and sanitized reports from `session.diagnostics`. Each stream takes one consumer. Neither stream is required to execute handlers. Diagnostics retain the newest 128 reports and omit tokens, argument values, raw payloads, and handler errors. Returning or throwing from the observer ends the execution scope.
