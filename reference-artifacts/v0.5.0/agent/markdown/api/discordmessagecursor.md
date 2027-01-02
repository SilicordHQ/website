# DiscordMessageCursor

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordmessagecursor/)

## DiscordMessageCursor

```swift
enum DiscordMessageCursor
```

A single position in a channel's message history.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecursor/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L4)

## DiscordMessageCursor.after(_:)

```swift
case after(MessageID)
```

Fetch messages newer than this ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecursor/after%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L8)

## DiscordMessageCursor.around(_:)

```swift
case around(MessageID)
```

Fetch messages around this ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecursor/around%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L10)

## DiscordMessageCursor.before(_:)

```swift
case before(MessageID)
```

Fetch messages older than this ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecursor/before%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L6)
