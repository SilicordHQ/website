# DiscordGatewayMessageUpdate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/)

## DiscordGatewayMessageUpdate

```swift
struct DiscordGatewayMessageUpdate
```

A partial MESSAGE_UPDATE dispatch. Only the message and channel IDs are required.

Omission does not indicate a change. Non-nullable fields use nil for omission;
nullable fields use ``DiscordGatewayField`` to distinguish omission from null.
Empty content or collections are preserved even when Discord withholds content.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L18)

## DiscordGatewayMessageUpdate.activity

```swift
let activity: DiscordGatewayObject?
```

The message activity object, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/activity/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L102)

## DiscordGatewayMessageUpdate.actor

```swift
let actor: DiscordUser?
```

The user who triggered the message when different from the author.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/actor/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L137)

## DiscordGatewayMessageUpdate.application

```swift
let application: DiscordGatewayObject?
```

The partial application object, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/application/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L104)

## DiscordGatewayMessageUpdate.applicationID

```swift
let applicationID: ApplicationID?
```

The application associated with the message, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L100)

## DiscordGatewayMessageUpdate.attachments

```swift
let attachments: [DiscordGatewayObject]?
```

Attachment objects, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/attachments/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L92)

## DiscordGatewayMessageUpdate.author

```swift
let author: Author?
```

The author, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/author-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L64)

## DiscordGatewayMessageUpdate.Author

```swift
struct Author
```

A message author as supplied in an update.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/author-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L20)

## DiscordGatewayMessageUpdate.Author.avatar

```swift
let avatar: String?
```

The avatar hash, if set.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/author-swift.struct/avatar/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L27)

## DiscordGatewayMessageUpdate.Author.id

```swift
let id: Snowflake<Author>
```

The author Snowflake. It may identify a user or a webhook; the update
can omit the separate webhook ID that disambiguates them.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/author-swift.struct/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L23)

## DiscordGatewayMessageUpdate.Author.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/author-swift.struct/init%28from%3A%29/)

## DiscordGatewayMessageUpdate.Author.isBot

```swift
let isBot: Bool?
```

Whether Discord marks the author as a bot, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/author-swift.struct/isbot/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L29)

## DiscordGatewayMessageUpdate.Author.username

```swift
let username: String
```

The username or webhook name shown on the message.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/author-swift.struct/username/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L25)

## DiscordGatewayMessageUpdate.call

```swift
let call: DiscordGatewayObject?
```

The call, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/call/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L133)

## DiscordGatewayMessageUpdate.channelID

```swift
let channelID: ChannelID
```

The channel containing the message.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L58)

## DiscordGatewayMessageUpdate.channelType

```swift
let channelType: Int?
```

Discord's numeric channel type, including unknown values.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/channeltype/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L62)

## DiscordGatewayMessageUpdate.components

```swift
let components: [DiscordGatewayObject]?
```

Message components, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/components/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L119)

## DiscordGatewayMessageUpdate.content

```swift
let content: String?
```

Text as supplied, including the empty string.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/content/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L70)

## DiscordGatewayMessageUpdate.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L220)

## DiscordGatewayMessageUpdate.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L218)

## DiscordGatewayMessageUpdate.editedTimestamp

```swift
let editedTimestamp: DiscordGatewayField<Date>
```

When the message was edited. Null means Discord reports no edit timestamp.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/editedtimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L74)

## DiscordGatewayMessageUpdate.embeds

```swift
let embeds: [DiscordGatewayObject]?
```

Embed objects, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/embeds/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L94)

## DiscordGatewayMessageUpdate.flags

```swift
let flags: UInt64?
```

The message's flag bits, including unknown bits.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L78)

## DiscordGatewayMessageUpdate.guildID

```swift
let guildID: GuildID?
```

The guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L60)

## DiscordGatewayMessageUpdate.id

```swift
let id: MessageID
```

The message identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L56)

## DiscordGatewayMessageUpdate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes a partial message without supplying defaults for missing fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L166)

## DiscordGatewayMessageUpdate.interaction

```swift
let interaction: DiscordGatewayObject?
```

The deprecated interaction object, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/interaction/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L115)

## DiscordGatewayMessageUpdate.interactionMetadata

```swift
let interactionMetadata: DiscordGatewayObject?
```

The interaction metadata, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/interactionmetadata/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L113)

## DiscordGatewayMessageUpdate.isPinned

```swift
let isPinned: Bool?
```

Whether the message is pinned, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/ispinned/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L80)

## DiscordGatewayMessageUpdate.isTTS

```swift
let isTTS: Bool?
```

The supplied TTS flag. Discord documents it as false in message updates.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/istts/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L82)

## DiscordGatewayMessageUpdate.member

```swift
let member: DiscordGatewayMember?
```

The author's guild member information, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/member/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L66)

## DiscordGatewayMessageUpdate.mentionChannels

```swift
let mentionChannels: [DiscordGatewayObject]?
```

Channel mention objects, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/mentionchannels/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L90)

## DiscordGatewayMessageUpdate.mentionedRoleIDs

```swift
let mentionedRoleIDs: [RoleID]?
```

Mentioned role identifiers in the supplied order.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/mentionedroleids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L88)

## DiscordGatewayMessageUpdate.mentionedUserIDs

```swift
let mentionedUserIDs: [UserID]?
```

Mentioned user identifiers in the supplied order.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/mentioneduserids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L86)

## DiscordGatewayMessageUpdate.mentionsEveryone

```swift
let mentionsEveryone: Bool?
```

Whether the message mentions everyone, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/mentionseveryone/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L84)

## DiscordGatewayMessageUpdate.messageReference

```swift
let messageReference: DiscordGatewayObject?
```

The source message reference, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/messagereference/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L106)

## DiscordGatewayMessageUpdate.messageSnapshots

```swift
let messageSnapshots: [DiscordGatewayObject]?
```

Forwarded message snapshots, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/messagesnapshots/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L108)

## DiscordGatewayMessageUpdate.Nonce

```swift
enum Nonce
```

The nonce Discord supplied to correlate the message with a send request.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/nonce-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L38)

## DiscordGatewayMessageUpdate.Nonce.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes either documented representation without converting between them.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/nonce-swift.enum/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L45)

## DiscordGatewayMessageUpdate.Nonce.integer(_:)

```swift
case integer(Int64)
```

An integer nonce.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/nonce-swift.enum/integer%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L40)

## DiscordGatewayMessageUpdate.Nonce.string(_:)

```swift
case string(String)
```

A string nonce, even when it contains only digits.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/nonce-swift.enum/string%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L42)

## DiscordGatewayMessageUpdate.nonce

```swift
let nonce: Nonce?
```

The message nonce, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/nonce-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L98)

## DiscordGatewayMessageUpdate.poll

```swift
let poll: DiscordGatewayObject?
```

The poll, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/poll/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L131)

## DiscordGatewayMessageUpdate.position

```swift
let position: Int?
```

Approximate position in a thread, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/position/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L125)

## DiscordGatewayMessageUpdate.reactions

```swift
let reactions: [DiscordGatewayReactionSummary]?
```

Reaction summaries, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/reactions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L96)

## DiscordGatewayMessageUpdate.referencedMessage

```swift
let referencedMessage: DiscordGatewayField<DiscordMessage>
```

The referenced message. Null means it was deleted or, for a thread starter,
that it is unavailable to the bot.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/referencedmessage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L111)

## DiscordGatewayMessageUpdate.resolved

```swift
let resolved: DiscordGatewayObject?
```

Resolved entities referenced by the message, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/resolved/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L129)

## DiscordGatewayMessageUpdate.roleSubscriptionData

```swift
let roleSubscriptionData: DiscordGatewayObject?
```

Role subscription data, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/rolesubscriptiondata/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L127)

## DiscordGatewayMessageUpdate.sharedClientTheme

```swift
let sharedClientTheme: DiscordGatewayObject?
```

The shared client theme, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/sharedclienttheme/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L135)

## DiscordGatewayMessageUpdate.stickerItems

```swift
let stickerItems: [DiscordGatewayObject]?
```

Partial sticker items, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/stickeritems/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L121)

## DiscordGatewayMessageUpdate.stickers

```swift
let stickers: [DiscordGatewayObject]?
```

The deprecated sticker objects, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/stickers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L123)

## DiscordGatewayMessageUpdate.thread

```swift
let thread: DiscordGatewayObject?
```

The thread started from the message, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/thread/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L117)

## DiscordGatewayMessageUpdate.timestamp

```swift
let timestamp: Date?
```

When the message was sent, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/timestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L72)

## DiscordGatewayMessageUpdate.type

```swift
let type: Int?
```

Discord's numeric message type, including unknown values.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L76)

## DiscordGatewayMessageUpdate.webhookID

```swift
let webhookID: WebhookID?
```

The webhook that generated the message, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymessageupdate/webhookid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L68)
