# DiscordInteractionMessage

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/)

## DiscordInteractionMessage

```swift
struct DiscordInteractionMessage
```

The supplied core fields of a resolved message, not a full REST message.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L191)

## DiscordInteractionMessage.attachments

```swift
let attachments: [DiscordInteractionAttachment]?
```

Attachments on the message, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/attachments/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L219)

## DiscordInteractionMessage.author

```swift
let author: DiscordGatewayMessageUpdate.Author?
```

The message author, when supplied. The author may be a user or a webhook.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/author/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L197)

## DiscordInteractionMessage.channelID

```swift
let channelID: ChannelID?
```

The channel containing the message, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/channelid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L195)

## DiscordInteractionMessage.content

```swift
let content: String?
```

The text as sent, including the empty string, or nil if omitted.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/content/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L201)

## DiscordInteractionMessage.editedTimestamp

```swift
let editedTimestamp: String?
```

The ISO 8601 edit timestamp, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/editedtimestamp/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L205)

## DiscordInteractionMessage.flags

```swift
let flags: UInt64?
```

Message flag bits, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/flags/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L209)

## DiscordInteractionMessage.id

```swift
let id: MessageID
```

The message's identifier.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/id/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L193)

## DiscordInteractionMessage.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/init%28from%3A%29/)

## DiscordInteractionMessage.isPinned

```swift
let isPinned: Bool?
```

Whether the message is pinned, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/ispinned/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L211)

## DiscordInteractionMessage.isTTS

```swift
let isTTS: Bool?
```

Whether the message uses text-to-speech, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/istts/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L213)

## DiscordInteractionMessage.mentionedRoleIDs

```swift
let mentionedRoleIDs: [RoleID]?
```

The IDs of mentioned roles, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/mentionedroleids/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L217)

## DiscordInteractionMessage.mentionsEveryone

```swift
let mentionsEveryone: Bool?
```

Whether the message mentions everyone, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/mentionseveryone/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L215)

## DiscordInteractionMessage.timestamp

```swift
let timestamp: String?
```

The ISO 8601 send timestamp, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/timestamp/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L203)

## DiscordInteractionMessage.type

```swift
let type: Int?
```

The numeric message type, including unrecognized codes.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/type/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L207)

## DiscordInteractionMessage.webhookID

```swift
let webhookID: WebhookID?
```

The originating webhook, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmessage/webhookid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L199)
