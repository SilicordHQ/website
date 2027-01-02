# DiscordGatewayMessageReactionAdd

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/)

## DiscordGatewayMessageReactionAdd

```swift
struct DiscordGatewayMessageReactionAdd
```

A MESSAGE_REACTION_ADD dispatch.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L135)

## DiscordGatewayMessageReactionAdd.burst

```swift
let burst: Bool
```

Whether Discord marks the reaction as a burst.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/burst/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L151)

## DiscordGatewayMessageReactionAdd.burstColors

```swift
let burstColors: [String]?
```

Colors Discord supplied for the burst animation, in `#rrggbb` format.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/burstcolors/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L153)

## DiscordGatewayMessageReactionAdd.channelID

```swift
let channelID: ChannelID
```

The message's channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L139)

## DiscordGatewayMessageReactionAdd.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L173)

## DiscordGatewayMessageReactionAdd.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L171)

## DiscordGatewayMessageReactionAdd.emoji

```swift
let emoji: DiscordGatewayReactionEmoji
```

The emoji used.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/emoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L147)

## DiscordGatewayMessageReactionAdd.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L143)

## DiscordGatewayMessageReactionAdd.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/init%28from%3A%29/)

## DiscordGatewayMessageReactionAdd.member

```swift
let member: DiscordGatewayMember?
```

The reacting member, when supplied in a guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/member/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L145)

## DiscordGatewayMessageReactionAdd.messageAuthorID

```swift
let messageAuthorID: UserID?
```

The message's author, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/messageauthorid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L149)

## DiscordGatewayMessageReactionAdd.messageID

```swift
let messageID: MessageID
```

The message that received the reaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/messageid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L141)

## DiscordGatewayMessageReactionAdd.reactionType

```swift
var reactionType: DiscordReactionType? { get }
```

The reaction type if Silicord recognizes its numeric value.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/reactiontype/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L158)

## DiscordGatewayMessageReactionAdd.type

```swift
let type: Int
```

Discord's numeric reaction type, including unknown values.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L155)

## DiscordGatewayMessageReactionAdd.userID

```swift
let userID: UserID
```

The user who reacted.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagereactionadd/userid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L137)
