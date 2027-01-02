# DiscordGatewayThreadMemberUpdate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmemberupdate/)

## DiscordGatewayThreadMemberUpdate

```swift
struct DiscordGatewayThreadMemberUpdate
```

A THREAD_MEMBER_UPDATE dispatch for the bot's own membership.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmemberupdate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L60)

## DiscordGatewayThreadMemberUpdate.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmemberupdate/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L61)

## DiscordGatewayThreadMemberUpdate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmemberupdate/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L66)

## DiscordGatewayThreadMemberUpdate.membership

```swift
let membership: DiscordThreadMember
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmemberupdate/membership/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L62)
