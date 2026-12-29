# DiscordGatewayGuildDelete

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguilddelete/)

## DiscordGatewayGuildDelete

```swift
struct DiscordGatewayGuildDelete
```

A GUILD_DELETE dispatch, not a guild or a record of who initiated removal.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguilddelete/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L184)

## DiscordGatewayGuildDelete.Disposition

```swift
enum Disposition
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguilddelete/disposition-swift.enum/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L185)

## DiscordGatewayGuildDelete.Disposition.removed

```swift
case removed
```

The bot left or was removed from the guild.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguilddelete/disposition-swift.enum/removed/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L189)

## DiscordGatewayGuildDelete.Disposition.unavailable

```swift
case unavailable
```

The guild is temporarily unavailable. It can be delivered again in GUILD_CREATE.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguilddelete/disposition-swift.enum/unavailable/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L187)

## DiscordGatewayGuildDelete.disposition

```swift
let disposition: Disposition
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguilddelete/disposition-swift.property/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L193)

## DiscordGatewayGuildDelete.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguilddelete/guildid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L192)

## DiscordGatewayGuildDelete.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguilddelete/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L197)
