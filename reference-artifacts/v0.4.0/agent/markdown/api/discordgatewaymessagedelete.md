# DiscordGatewayMessageDelete

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedelete/)

## DiscordGatewayMessageDelete

```swift
struct DiscordGatewayMessageDelete
```

A MESSAGE_DELETE dispatch.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedelete/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L224)

## DiscordGatewayMessageDelete.channelID

```swift
let channelID: ChannelID
```

The channel that contained the message.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedelete/channelid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L228)

## DiscordGatewayMessageDelete.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedelete/guildid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L230)

## DiscordGatewayMessageDelete.id

```swift
let id: MessageID
```

The deleted message.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedelete/id/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L226)

## DiscordGatewayMessageDelete.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedelete/init%28from%3A%29/)
