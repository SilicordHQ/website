# DiscordGatewayGuildMemberRemove

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberremove/)

## DiscordGatewayGuildMemberRemove

```swift
struct DiscordGatewayGuildMemberRemove
```

A GUILD_MEMBER_REMOVE dispatch. It supplies a user, not the former member profile.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberremove/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L76)

## DiscordGatewayGuildMemberRemove.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberremove/guildid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L77)

## DiscordGatewayGuildMemberRemove.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberremove/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L85)

## DiscordGatewayGuildMemberRemove.user

```swift
let user: DiscordUser
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberremove/user/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L78)
