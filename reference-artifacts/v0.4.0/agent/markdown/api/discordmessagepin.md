# DiscordMessagePin

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordmessagepin/)

## DiscordMessagePin

```swift
struct DiscordMessagePin
```

A pinned message and its pin timestamp.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagepin/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessagePins.swift#L28)

## DiscordMessagePin.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagepin/init%28from%3A%29/)

## DiscordMessagePin.message

```swift
let message: DiscordMessage
```

The pinned message.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagepin/message/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessagePins.swift#L32)

## DiscordMessagePin.pinnedAt

```swift
let pinnedAt: DiscordPinCursor
```

The timestamp to use as a cursor, not the message's creation time.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagepin/pinnedat/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessagePins.swift#L30)
