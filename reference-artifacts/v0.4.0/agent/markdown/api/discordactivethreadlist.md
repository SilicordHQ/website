# DiscordActiveThreadList

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordactivethreadlist/)

## DiscordActiveThreadList

```swift
struct DiscordActiveThreadList
```

The active threads visible to the bot in a guild. This listing is not paginated.

[DocC](/reference/v0.4.0/documentation/silicord/discordactivethreadlist/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadModels.swift#L26)

## DiscordActiveThreadList.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordactivethreadlist/init%28from%3A%29/)

## DiscordActiveThreadList.members

```swift
let members: [DiscordThreadMember]
```

The bot's memberships. Match entries by thread ID, not array position.

[DocC](/reference/v0.4.0/documentation/silicord/discordactivethreadlist/members/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadModels.swift#L30)

## DiscordActiveThreadList.threads

```swift
let threads: [DiscordChannel]
```

Visible public and private threads, in descending thread ID order.

[DocC](/reference/v0.4.0/documentation/silicord/discordactivethreadlist/threads/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadModels.swift#L28)
