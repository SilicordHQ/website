# DiscordGatewayMessageDeleteBulk

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedeletebulk/)

## DiscordGatewayMessageDeleteBulk

```swift
struct DiscordGatewayMessageDeleteBulk
```

A MESSAGE_DELETE_BULK dispatch.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedeletebulk/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L240)

## DiscordGatewayMessageDeleteBulk.channelID

```swift
let channelID: ChannelID
```

The channel that contained the messages.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedeletebulk/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L244)

## DiscordGatewayMessageDeleteBulk.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedeletebulk/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L246)

## DiscordGatewayMessageDeleteBulk.ids

```swift
let ids: [MessageID]
```

The deleted messages, in the order supplied by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedeletebulk/ids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L242)

## DiscordGatewayMessageDeleteBulk.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagedeletebulk/init%28from%3A%29/)
