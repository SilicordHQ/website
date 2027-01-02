# DiscordGatewayMessageReactionRemoveAll

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveall/)

## DiscordGatewayMessageReactionRemoveAll

```swift
struct DiscordGatewayMessageReactionRemoveAll
```

A MESSAGE_REACTION_REMOVE_ALL dispatch.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveall/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L211)

## DiscordGatewayMessageReactionRemoveAll.channelID

```swift
let channelID: ChannelID
```

The message's channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveall/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L213)

## DiscordGatewayMessageReactionRemoveAll.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveall/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L217)

## DiscordGatewayMessageReactionRemoveAll.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveall/init%28from%3A%29/)

## DiscordGatewayMessageReactionRemoveAll.messageID

```swift
let messageID: MessageID
```

The message whose reactions were removed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveall/messageid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L215)
