# DiscordMessage

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordmessage/)

## DiscordMessage

```swift
struct DiscordMessage
```

A received message from REST, the Gateway, or an interaction response.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L46)

## DiscordMessage.attachments

```swift
let attachments: [DiscordAttachment]
```

The received attachment metadata. Discord may withhold it, and decoding never downloads files.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/attachments/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L90)

## DiscordMessage.author

```swift
let author: Author
```

The message author.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/author-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L72)

## DiscordMessage.Author

```swift
struct Author
```

A user or webhook presented as the message author.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/author-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L48)

## DiscordMessage.Author.avatar

```swift
let avatar: String?
```

The author's avatar hash, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/author-swift.struct/avatar/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L62)

## DiscordMessage.Author.ID

```swift
enum ID
```

An author identifier scoped to the source of the message.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/author-swift.struct/id-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L50)

## DiscordMessage.Author.ID.user(_:)

```swift
case user(UserID)
```

An ordinary user or bot author.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/author-swift.struct/id-swift.enum/user%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L52)

## DiscordMessage.Author.ID.webhook(_:)

```swift
case webhook(WebhookID)
```

A webhook author. Its identifier is not a user ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/author-swift.struct/id-swift.enum/webhook%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L54)

## DiscordMessage.Author.id

```swift
let id: ID
```

The author identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/author-swift.struct/id-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L58)

## DiscordMessage.Author.isBot

```swift
let isBot: Bool?
```

Whether Discord marks the author as a bot, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/author-swift.struct/isbot/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L64)

## DiscordMessage.Author.username

```swift
let username: String
```

The username or webhook name shown on the message.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/author-swift.struct/username/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L60)

## DiscordMessage.channelID

```swift
let channelID: ChannelID
```

The channel the message belongs to.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L70)

## DiscordMessage.content

```swift
let content: String
```

Text returned by Discord. This can be empty, including when Discord withholds message content.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/content/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L74)

## DiscordMessage.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L149)

## DiscordMessage.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L147)

## DiscordMessage.editedTimestamp

```swift
let editedTimestamp: Date?
```

When the message was edited, or nil if it has not been edited.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/editedtimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L78)

## DiscordMessage.embeds

```swift
let embeds: [DiscordEmbed]
```

The received embeds. Discord may withhold them, even when the message has embeds.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/embeds/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L88)

## DiscordMessage.flags

```swift
let flags: DiscordMessageFlags?
```

Discord's message flags, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L92)

## DiscordMessage.id

```swift
let id: MessageID
```

The message identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L68)

## DiscordMessage.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes the message object, including Discord's ISO 8601 timestamps.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L110)

## DiscordMessage.isPinned

```swift
let isPinned: Bool
```

Whether the message is pinned.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/ispinned/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L82)

## DiscordMessage.isTTS

```swift
let isTTS: Bool
```

Whether the message was sent with text-to-speech.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/istts/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L84)

## DiscordMessage.mentionsEveryone

```swift
let mentionsEveryone: Bool
```

Whether the message mentions everyone.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/mentionseveryone/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L86)

## DiscordMessage.timestamp

```swift
let timestamp: Date
```

When the message was sent.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/timestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L76)

## DiscordMessage.type

```swift
let type: Int
```

Discord's numeric message type. Unknown values are preserved.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessage/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L80)
