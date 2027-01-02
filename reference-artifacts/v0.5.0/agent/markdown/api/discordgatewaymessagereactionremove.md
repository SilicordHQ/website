# DiscordGatewayMessageReactionRemove

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/)

## DiscordGatewayMessageReactionRemove

```swift
struct DiscordGatewayMessageReactionRemove
```

A MESSAGE_REACTION_REMOVE dispatch.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L177)

## DiscordGatewayMessageReactionRemove.burst

```swift
let burst: Bool
```

Whether Discord marks the removed reaction as a burst.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/burst/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L189)

## DiscordGatewayMessageReactionRemove.channelID

```swift
let channelID: ChannelID
```

The message's channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L181)

## DiscordGatewayMessageReactionRemove.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L207)

## DiscordGatewayMessageReactionRemove.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L205)

## DiscordGatewayMessageReactionRemove.emoji

```swift
let emoji: DiscordGatewayReactionEmoji
```

The emoji removed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/emoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L187)

## DiscordGatewayMessageReactionRemove.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L185)

## DiscordGatewayMessageReactionRemove.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/init%28from%3A%29/)

## DiscordGatewayMessageReactionRemove.messageID

```swift
let messageID: MessageID
```

The message that lost the reaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/messageid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L183)

## DiscordGatewayMessageReactionRemove.reactionType

```swift
var reactionType: DiscordReactionType? { get }
```

The reaction type if Silicord recognizes its numeric value.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/reactiontype/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L194)

## DiscordGatewayMessageReactionRemove.type

```swift
let type: Int
```

Discord's numeric reaction type, including unknown values.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L191)

## DiscordGatewayMessageReactionRemove.userID

```swift
let userID: UserID
```

The user whose reaction was removed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionremove/userid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L179)
