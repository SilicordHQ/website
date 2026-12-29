# DiscordGatewayThreadMemberUpdate

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewaythreadmemberupdate/)

## DiscordGatewayThreadMemberUpdate

```swift
struct DiscordGatewayThreadMemberUpdate
```

A THREAD_MEMBER_UPDATE dispatch for the bot's own membership.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaythreadmemberupdate/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L60)

## DiscordGatewayThreadMemberUpdate.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaythreadmemberupdate/guildid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L61)

## DiscordGatewayThreadMemberUpdate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaythreadmemberupdate/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L66)

## DiscordGatewayThreadMemberUpdate.membership

```swift
let membership: DiscordThreadMember
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaythreadmemberupdate/membership/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L62)
