# DiscordActiveThreadList

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordactivethreadlist/)

## DiscordActiveThreadList

```swift
struct DiscordActiveThreadList
```

The active threads visible to the bot in a guild. This listing is not paginated.

[DocC](/reference/v0.5.0/documentation/silicord/discordactivethreadlist/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L26)

## DiscordActiveThreadList.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordactivethreadlist/init%28from%3A%29/)

## DiscordActiveThreadList.members

```swift
let members: [DiscordThreadMember]
```

The bot's memberships. Match entries by thread ID, not array position.

[DocC](/reference/v0.5.0/documentation/silicord/discordactivethreadlist/members/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L30)

## DiscordActiveThreadList.threads

```swift
let threads: [DiscordChannel]
```

Visible public and private threads, in descending thread ID order.

[DocC](/reference/v0.5.0/documentation/silicord/discordactivethreadlist/threads/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L28)
