# DiscordGatewayMessageReactionRemoveAll

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagereactionremoveall/)

## DiscordGatewayMessageReactionRemoveAll

```swift
struct DiscordGatewayMessageReactionRemoveAll
```

A MESSAGE_REACTION_REMOVE_ALL dispatch.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagereactionremoveall/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L211)

## DiscordGatewayMessageReactionRemoveAll.channelID

```swift
let channelID: ChannelID
```

The message's channel.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagereactionremoveall/channelid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L213)

## DiscordGatewayMessageReactionRemoveAll.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagereactionremoveall/guildid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L217)

## DiscordGatewayMessageReactionRemoveAll.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagereactionremoveall/init%28from%3A%29/)

## DiscordGatewayMessageReactionRemoveAll.messageID

```swift
let messageID: MessageID
```

The message whose reactions were removed.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagereactionremoveall/messageid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L215)
