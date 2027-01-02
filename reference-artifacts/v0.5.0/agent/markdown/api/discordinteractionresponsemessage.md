# DiscordInteractionResponseMessage

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponsemessage/)

## DiscordInteractionResponseMessage

```swift
struct DiscordInteractionResponseMessage
```

A message returned by an interaction callback or webhook.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponsemessage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L12)

## DiscordInteractionResponseMessage.flags

```swift
var flags: UInt64? { get }
```

Discord's actual message flags, including unknown bits, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponsemessage/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L16)

## DiscordInteractionResponseMessage.isEphemeral

```swift
var isEphemeral: Bool? { get }
```

Whether Discord made the message ephemeral. Nil means flags were omitted.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponsemessage/isephemeral/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L18)

## DiscordInteractionResponseMessage.message

```swift
let message: DiscordMessage
```

The received message, including its embeds, attachments, and typed flags.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponsemessage/message/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L14)
