# DiscordInteractionSession

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsession/)

## DiscordInteractionSession

```swift
struct DiscordInteractionSession
```

Optional observation streams for one interaction execution scope.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsession/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L183)

## DiscordInteractionSession.diagnostics

```swift
let diagnostics: AsyncStream<DiscordInteractionDiagnostic>
```

Single-consumer diagnostics, keeping the newest 128 when the observer falls behind.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsession/diagnostics/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L187)

## DiscordInteractionSession.events

```swift
let events: AsyncThrowingStream<DiscordGatewayEvent, any Error>
```

The ordinary, single-consumer Gateway stream. Never drives interaction execution.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsession/events/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L185)
