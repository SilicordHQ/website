# DiscordCommandAcknowledgment

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandacknowledgment/)

## DiscordCommandAcknowledgment

```swift
enum DiscordCommandAcknowledgment
```

How a command is acknowledged before calling its handler.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandacknowledgment/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L2)

## DiscordCommandAcknowledgment.deferReply(visibility:)

```swift
case deferReply(visibility: DiscordInteractionVisibility)
```

Send a loading response first. The handler runs only after a confirmed defer.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandacknowledgment/deferreply%28visibility%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L6)

## DiscordCommandAcknowledgment.manual

```swift
case manual
```

The handler must reply or defer within the acknowledgment deadline.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandacknowledgment/manual/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L4)
