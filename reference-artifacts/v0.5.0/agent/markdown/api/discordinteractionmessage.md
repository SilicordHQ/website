# DiscordInteractionMessage

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/)

## DiscordInteractionMessage

```swift
struct DiscordInteractionMessage
```

The supplied core fields of a resolved message, not a full REST message.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L205)

## DiscordInteractionMessage.attachments

```swift
let attachments: [DiscordInteractionAttachment]?
```

Attachments on the message, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/attachments/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L233)

## DiscordInteractionMessage.author

```swift
let author: DiscordGatewayMessageUpdate.Author?
```

The message author, when supplied. The author may be a user or a webhook.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/author/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L211)

## DiscordInteractionMessage.channelID

```swift
let channelID: ChannelID?
```

The channel containing the message, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L209)

## DiscordInteractionMessage.content

```swift
let content: String?
```

The text as sent, including the empty string, or nil if omitted.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/content/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L215)

## DiscordInteractionMessage.editedTimestamp

```swift
let editedTimestamp: String?
```

The ISO 8601 edit timestamp, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/editedtimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L219)

## DiscordInteractionMessage.flags

```swift
let flags: UInt64?
```

Message flag bits, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L223)

## DiscordInteractionMessage.id

```swift
let id: MessageID
```

The message's identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L207)

## DiscordInteractionMessage.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/init%28from%3A%29/)

## DiscordInteractionMessage.isPinned

```swift
let isPinned: Bool?
```

Whether the message is pinned, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/ispinned/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L225)

## DiscordInteractionMessage.isTTS

```swift
let isTTS: Bool?
```

Whether the message uses text-to-speech, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/istts/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L227)

## DiscordInteractionMessage.mentionedRoleIDs

```swift
let mentionedRoleIDs: [RoleID]?
```

The IDs of mentioned roles, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/mentionedroleids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L231)

## DiscordInteractionMessage.mentionsEveryone

```swift
let mentionsEveryone: Bool?
```

Whether the message mentions everyone, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/mentionseveryone/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L229)

## DiscordInteractionMessage.timestamp

```swift
let timestamp: String?
```

The ISO 8601 send timestamp, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/timestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L217)

## DiscordInteractionMessage.type

```swift
let type: Int?
```

The numeric message type, including unrecognized codes.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L221)

## DiscordInteractionMessage.webhookID

```swift
let webhookID: WebhookID?
```

The originating webhook, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmessage/webhookid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L213)
