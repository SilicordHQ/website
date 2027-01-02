# DiscordGatewayMessageCreate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagecreate/)

## DiscordGatewayMessageCreate

```swift
struct DiscordGatewayMessageCreate
```

Core message fields plus the additional context of a Gateway MESSAGE_CREATE.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagecreate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L134)

## DiscordGatewayMessageCreate.channelType

```swift
let channelType: Int?
```

The numeric channel type, when supplied. Unknown values are preserved.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagecreate/channeltype/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L140)

## DiscordGatewayMessageCreate.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagecreate/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L148)

## DiscordGatewayMessageCreate.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits the message body and other server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagecreate/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L145)

## DiscordGatewayMessageCreate.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied. Direct messages and ephemeral messages do not include it.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagecreate/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L138)

## DiscordGatewayMessageCreate.mentionedUserIDs

```swift
let mentionedUserIDs: [UserID]
```

Identifiers of mentioned users in the order supplied by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagecreate/mentioneduserids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L142)

## DiscordGatewayMessageCreate.message

```swift
let message: DiscordMessage
```

The message, including user or webhook author. Content may be empty if Discord withholds it.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessagecreate/message/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L136)
