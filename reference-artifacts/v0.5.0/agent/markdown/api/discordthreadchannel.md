# DiscordThreadChannel

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/)

## DiscordThreadChannel

```swift
struct DiscordThreadChannel
```

Data reported for announcement, public, and private threads.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L49)

## DiscordThreadChannel.appliedTags

```swift
let appliedTags: [ForumTagID]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/appliedtags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L63)

## DiscordThreadChannel.appPermissions

```swift
let appPermissions: DiscordPermissionBits?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/apppermissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L67)

## DiscordThreadChannel.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/init%28from%3A%29/)

## DiscordThreadChannel.lastMessageID

```swift
let lastMessageID: MessageID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/lastmessageid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L53)

## DiscordThreadChannel.lastPinTimestamp

```swift
var lastPinTimestamp: Date? { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/lastpintimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L54)

## DiscordThreadChannel.member

```swift
let member: DiscordThreadMember?
```

Membership for the current user, when provided by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/member/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L65)

## DiscordThreadChannel.memberCount

```swift
let memberCount: Int?
```

The approximate member count. Discord stops counting at 50.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/membercount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L60)

## DiscordThreadChannel.messageCount

```swift
let messageCount: Int?
```

The number of messages, excluding deleted messages and the initial message.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/messagecount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L58)

## DiscordThreadChannel.metadata

```swift
let metadata: DiscordThreadMetadata?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/metadata/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L56)

## DiscordThreadChannel.ownerID

```swift
let ownerID: UserID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/ownerid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L52)

## DiscordThreadChannel.parentID

```swift
let parentID: ChannelID?
```

The channel in which the thread was created.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/parentid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L51)

## DiscordThreadChannel.permissions

```swift
let permissions: DiscordPermissionBits?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/permissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L66)

## DiscordThreadChannel.rateLimitPerUser

```swift
let rateLimitPerUser: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/ratelimitperuser/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L55)

## DiscordThreadChannel.totalMessagesSent

```swift
let totalMessagesSent: Int?
```

The lifetime message count, including deleted messages.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadchannel/totalmessagessent/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L62)
