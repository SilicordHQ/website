# DiscordGatewayChannelPinsUpdate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaychannelpinsupdate/)

## DiscordGatewayChannelPinsUpdate

```swift
struct DiscordGatewayChannelPinsUpdate
```

A CHANNEL_PINS_UPDATE dispatch, sent for pinning or unpinning, not deletion.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaychannelpinsupdate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L256)

## DiscordGatewayChannelPinsUpdate.channelID

```swift
let channelID: ChannelID
```

The channel whose pins changed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaychannelpinsupdate/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L258)

## DiscordGatewayChannelPinsUpdate.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaychannelpinsupdate/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L260)

## DiscordGatewayChannelPinsUpdate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes the channel and the optional, nullable pin timestamp.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaychannelpinsupdate/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L271)

## DiscordGatewayChannelPinsUpdate.lastPinTimestamp

```swift
let lastPinTimestamp: DiscordGatewayField<Date>
```

When the most recent pin was added. Null means there are no pins.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaychannelpinsupdate/lastpintimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L262)
