# DiscordInteractionHandlers

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionhandlers/)

## DiscordInteractionHandlers

```swift
struct DiscordInteractionHandlers
```

Optional handlers for the supported Gateway interaction kinds.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionhandlers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L10)

## DiscordInteractionHandlers.Autocomplete

```swift
typealias Autocomplete = @Sendable (DiscordAutocompleteInvocation, DiscordAutocompleteResponder) async throws -> Void
```

Receives an autocomplete request, which can omit required arguments.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionhandlers/autocomplete/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L18)

## DiscordInteractionHandlers.init(acknowledgment:slash:user:message:autocomplete:)

```swift
init(acknowledgment: DiscordCommandAcknowledgment = .manual, slash: Slash? = nil, user: User? = nil, message: Message? = nil, autocomplete: Autocomplete? = nil)
```

Supplies only the handlers the application needs. Unhandled commands receive a best-effort error.
The acknowledgment policy applies to commands only, never to autocomplete.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionhandlers/init%28acknowledgment%3Aslash%3Auser%3Amessage%3Aautocomplete%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L28)

## DiscordInteractionHandlers.Message

```swift
typealias Message = @Sendable (DiscordMessageCommandInvocation, DiscordCommandResponder) async throws -> Void
```

Receives a message context menu command.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionhandlers/message/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L16)

## DiscordInteractionHandlers.Slash

```swift
typealias Slash = @Sendable (DiscordSlashCommandInvocation, DiscordCommandResponder) async throws -> Void
```

Receives a slash command before router-level argument validation.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionhandlers/slash/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L12)

## DiscordInteractionHandlers.User

```swift
typealias User = @Sendable (DiscordUserCommandInvocation, DiscordCommandResponder) async throws -> Void
```

Receives a user context menu command.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionhandlers/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L14)
