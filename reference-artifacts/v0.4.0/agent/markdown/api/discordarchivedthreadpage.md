# DiscordArchivedThreadPage

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordarchivedthreadpage/)

## DiscordArchivedThreadPage

```swift
struct DiscordArchivedThreadPage
```

One page of archived threads and the bot's memberships in those threads.

[DocC](/reference/v0.4.0/documentation/silicord/discordarchivedthreadpage/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadModels.swift#L34)

## DiscordArchivedThreadPage.hasMore

```swift
let hasMore: Bool
```

Whether additional results might be available.

[DocC](/reference/v0.4.0/documentation/silicord/discordarchivedthreadpage/hasmore/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadModels.swift#L40)

## DiscordArchivedThreadPage.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordarchivedthreadpage/init%28from%3A%29/)

## DiscordArchivedThreadPage.members

```swift
let members: [DiscordThreadMember]
```

The bot's memberships. Match entries by thread ID, not array position.

[DocC](/reference/v0.4.0/documentation/silicord/discordarchivedthreadpage/members/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadModels.swift#L38)

## DiscordArchivedThreadPage.threads

```swift
let threads: [DiscordChannel]
```

Threads in server order. The archive endpoint determines the sort key.

[DocC](/reference/v0.4.0/documentation/silicord/discordarchivedthreadpage/threads/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadModels.swift#L36)
