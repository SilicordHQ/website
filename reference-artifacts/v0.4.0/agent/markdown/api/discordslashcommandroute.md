# DiscordSlashCommandRoute

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandroute/)

## DiscordSlashCommandRoute

```swift
struct DiscordSlashCommandRoute
```

The handlers on one invocable slash command path.

[DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandroute/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordCommandRouter.swift#L12)

## DiscordSlashCommandRoute.Autocomplete

```swift
typealias Autocomplete = @Sendable (DiscordAutocompleteInvocation, DiscordCommandArguments, DiscordAutocompleteResponder) async throws -> Void
```

Receives the focused option and the partial arguments supplied so far.

[DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandroute/autocomplete/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordCommandRouter.swift#L18)

## DiscordSlashCommandRoute.Handler

```swift
typealias Handler = @Sendable (DiscordSlashCommandInvocation, DiscordCommandArguments, DiscordCommandResponder) async throws -> Void
```

Receives the invocation and validated leaf arguments.

[DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandroute/handler/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordCommandRouter.swift#L14)

## DiscordSlashCommandRoute.init(path:acknowledgment:autocomplete:handler:)

```swift
init(path: [String] = [], acknowledgment: DiscordCommandAcknowledgment = .manual, autocomplete: [String : Autocomplete] = [:], handler: @escaping Handler)
```

Registers an invocable path. Use an empty path for a command with no branches,
a subcommand name for a direct child, or the group and subcommand names in order.
All names are canonical, not localized. Autocomplete handlers are keyed by option name.

[DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandroute/init%28path%3Aacknowledgment%3Aautocomplete%3Ahandler%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordCommandRouter.swift#L30)
