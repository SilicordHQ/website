# DiscordInteractionResponseMessage

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresponsemessage/)

## DiscordInteractionResponseMessage

```swift
struct DiscordInteractionResponseMessage
```

A message returned by an interaction callback or webhook.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresponsemessage/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L12)

## DiscordInteractionResponseMessage.flags

```swift
let flags: UInt64?
```

Discord's actual message flags, including unknown bits, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresponsemessage/flags/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L16)

## DiscordInteractionResponseMessage.isEphemeral

```swift
var isEphemeral: Bool? { get }
```

Whether Discord made the message ephemeral. Nil means flags were omitted.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresponsemessage/isephemeral/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L18)

## DiscordInteractionResponseMessage.message

```swift
let message: DiscordMessage
```

The message's core fields.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresponsemessage/message/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L14)
