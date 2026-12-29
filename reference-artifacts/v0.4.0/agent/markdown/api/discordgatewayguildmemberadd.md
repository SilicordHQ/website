# DiscordGatewayGuildMemberAdd

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberadd/)

## DiscordGatewayGuildMemberAdd

```swift
struct DiscordGatewayGuildMemberAdd
```

A GUILD_MEMBER_ADD dispatch. Discord can also send it for an existing member.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberadd/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L4)

## DiscordGatewayGuildMemberAdd.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberadd/guildid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L5)

## DiscordGatewayGuildMemberAdd.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberadd/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L10)

## DiscordGatewayGuildMemberAdd.member

```swift
let member: DiscordGuildMember
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildmemberadd/member/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L6)
