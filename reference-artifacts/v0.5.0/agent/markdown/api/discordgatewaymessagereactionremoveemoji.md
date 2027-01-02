# DiscordGatewayMessageReactionRemoveEmoji

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveemoji/)

## DiscordGatewayMessageReactionRemoveEmoji

```swift
struct DiscordGatewayMessageReactionRemoveEmoji
```

A MESSAGE_REACTION_REMOVE_EMOJI dispatch.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L227)

## DiscordGatewayMessageReactionRemoveEmoji.channelID

```swift
let channelID: ChannelID
```

The message's channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveemoji/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L229)

## DiscordGatewayMessageReactionRemoveEmoji.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveemoji/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L247)

## DiscordGatewayMessageReactionRemoveEmoji.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveemoji/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L245)

## DiscordGatewayMessageReactionRemoveEmoji.emoji

```swift
let emoji: DiscordGatewayReactionEmoji
```

The emoji for which all reactions were removed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveemoji/emoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L235)

## DiscordGatewayMessageReactionRemoveEmoji.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveemoji/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L233)

## DiscordGatewayMessageReactionRemoveEmoji.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveemoji/init%28from%3A%29/)

## DiscordGatewayMessageReactionRemoveEmoji.messageID

```swift
let messageID: MessageID
```

The message whose reactions to this emoji were removed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremoveemoji/messageid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L231)
