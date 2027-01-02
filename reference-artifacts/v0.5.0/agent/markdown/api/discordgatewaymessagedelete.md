# DiscordGatewayMessageDelete

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedelete/)

## DiscordGatewayMessageDelete

```swift
struct DiscordGatewayMessageDelete
```

A MESSAGE_DELETE dispatch.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedelete/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L224)

## DiscordGatewayMessageDelete.channelID

```swift
let channelID: ChannelID
```

The channel that contained the message.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedelete/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L228)

## DiscordGatewayMessageDelete.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedelete/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L230)

## DiscordGatewayMessageDelete.id

```swift
let id: MessageID
```

The deleted message.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedelete/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L226)

## DiscordGatewayMessageDelete.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedelete/init%28from%3A%29/)
