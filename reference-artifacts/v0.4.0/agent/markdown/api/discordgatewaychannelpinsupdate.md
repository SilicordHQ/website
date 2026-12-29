# DiscordGatewayChannelPinsUpdate

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewaychannelpinsupdate/)

## DiscordGatewayChannelPinsUpdate

```swift
struct DiscordGatewayChannelPinsUpdate
```

A CHANNEL_PINS_UPDATE dispatch, sent for pinning or unpinning, not deletion.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaychannelpinsupdate/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L256)

## DiscordGatewayChannelPinsUpdate.channelID

```swift
let channelID: ChannelID
```

The channel whose pins changed.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaychannelpinsupdate/channelid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L258)

## DiscordGatewayChannelPinsUpdate.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaychannelpinsupdate/guildid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L260)

## DiscordGatewayChannelPinsUpdate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes the channel and the optional, nullable pin timestamp.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaychannelpinsupdate/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L271)

## DiscordGatewayChannelPinsUpdate.lastPinTimestamp

```swift
let lastPinTimestamp: DiscordGatewayField<Date>
```

When the most recent pin was added. Null means there are no pins.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaychannelpinsupdate/lastpintimestamp/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L262)
