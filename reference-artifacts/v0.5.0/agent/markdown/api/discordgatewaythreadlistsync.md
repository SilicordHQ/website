# DiscordGatewayThreadListSync

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadlistsync/)

## DiscordGatewayThreadListSync

```swift
struct DiscordGatewayThreadListSync
```

A THREAD_LIST_SYNC dispatch when the bot gains access to visible threads.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadlistsync/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L34)

## DiscordGatewayThreadListSync.channelIDs

```swift
let channelIDs: [ChannelID]?
```

The parent channels covered by this sync, including those with no active
threads. Nil denotes a guild-wide sync and is distinct from an empty list.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadlistsync/channelids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L38)

## DiscordGatewayThreadListSync.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadlistsync/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L35)

## DiscordGatewayThreadListSync.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadlistsync/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L50)

## DiscordGatewayThreadListSync.members

```swift
let members: [DiscordThreadMember]
```

The bot's memberships in the synced threads. Match entries by thread ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadlistsync/members/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L42)

## DiscordGatewayThreadListSync.threads

```swift
let threads: [DiscordChannel]
```

The active, visible threads in scope.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadlistsync/threads/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L40)
