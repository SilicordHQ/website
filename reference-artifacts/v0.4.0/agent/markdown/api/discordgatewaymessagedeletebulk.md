# DiscordGatewayMessageDeleteBulk

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedeletebulk/)

## DiscordGatewayMessageDeleteBulk

```swift
struct DiscordGatewayMessageDeleteBulk
```

A MESSAGE_DELETE_BULK dispatch.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedeletebulk/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L240)

## DiscordGatewayMessageDeleteBulk.channelID

```swift
let channelID: ChannelID
```

The channel that contained the messages.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedeletebulk/channelid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L244)

## DiscordGatewayMessageDeleteBulk.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedeletebulk/guildid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L246)

## DiscordGatewayMessageDeleteBulk.ids

```swift
let ids: [MessageID]
```

The deleted messages, in the order supplied by Discord.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedeletebulk/ids/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L242)

## DiscordGatewayMessageDeleteBulk.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewaymessagedeletebulk/init%28from%3A%29/)
