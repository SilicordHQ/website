# DiscordGatewayGuildCreate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/)

## DiscordGatewayGuildCreate

```swift
enum DiscordGatewayGuildCreate
```

A GUILD_CREATE dispatch, which can be an outage notice instead of guild data.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L119)

## DiscordGatewayGuildCreate.Available

```swift
struct Available
```

The available form of a GUILD_CREATE dispatch.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L133)

## DiscordGatewayGuildCreate.available(_:)

```swift
indirect case available(Available)
```

The guild and its supplied resources.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L121)

## DiscordGatewayGuildCreate.Available.channels

```swift
let channels: [DiscordChannel]?
```

The guild channels supplied by Discord. An entry can omit its guild ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available/channels/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L143)

## DiscordGatewayGuildCreate.Available.guild

```swift
let guild: DiscordGatewayGuild
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available/guild/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L134)

## DiscordGatewayGuildCreate.Available.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L154)

## DiscordGatewayGuildCreate.Available.isLarge

```swift
let isLarge: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available/islarge/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L137)

## DiscordGatewayGuildCreate.Available.joinedAt

```swift
let joinedAt: Date?
```

When the authenticated bot joined the guild, if supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available/joinedat/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L136)

## DiscordGatewayGuildCreate.Available.memberCount

```swift
let memberCount: Int?
```

The total guild member count, not the size of the supplied member list.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available/membercount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L139)

## DiscordGatewayGuildCreate.Available.members

```swift
let members: [DiscordPartialGuildMember]?
```

The member profiles Discord supplied, which may be a subset of the roster.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available/members/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L141)

## DiscordGatewayGuildCreate.Available.threads

```swift
let threads: [DiscordChannel]?
```

Active threads visible to the bot.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/available/threads/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L145)

## DiscordGatewayGuildCreate.guildID

```swift
var guildID: GuildID { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L125)

## DiscordGatewayGuildCreate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L173)

## DiscordGatewayGuildCreate.unavailable(_:)

```swift
case unavailable(GuildID)
```

The guild is temporarily unavailable.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildcreate/unavailable%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L123)
