# DiscordArchivedThreadPage

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordarchivedthreadpage/)

## DiscordArchivedThreadPage

```swift
struct DiscordArchivedThreadPage
```

One page of archived threads and the bot's memberships in those threads.

[DocC](/reference/v0.5.0/documentation/silicord/discordarchivedthreadpage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L34)

## DiscordArchivedThreadPage.hasMore

```swift
let hasMore: Bool
```

Whether additional results might be available.

[DocC](/reference/v0.5.0/documentation/silicord/discordarchivedthreadpage/hasmore/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L40)

## DiscordArchivedThreadPage.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordarchivedthreadpage/init%28from%3A%29/)

## DiscordArchivedThreadPage.members

```swift
let members: [DiscordThreadMember]
```

The bot's memberships. Match entries by thread ID, not array position.

[DocC](/reference/v0.5.0/documentation/silicord/discordarchivedthreadpage/members/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L38)

## DiscordArchivedThreadPage.threads

```swift
let threads: [DiscordChannel]
```

Threads in server order. The archive endpoint determines the sort key.

[DocC](/reference/v0.5.0/documentation/silicord/discordarchivedthreadpage/threads/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L36)
