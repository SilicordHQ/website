# DiscordInteractionChannel

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/)

## DiscordInteractionChannel

```swift
struct DiscordInteractionChannel
```

A channel snapshot sent with an interaction. It contains only the fields Discord supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L21)

## DiscordInteractionChannel.applicationPermissions

```swift
let applicationPermissions: DiscordPermissionBits?
```

The application's effective permissions on this channel, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/applicationpermissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L56)

## DiscordInteractionChannel.flags

```swift
let flags: UInt64?
```

Channel flag bits, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L68)

## DiscordInteractionChannel.guildID

```swift
let guildID: GuildID?
```

The containing guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L66)

## DiscordInteractionChannel.id

```swift
let id: ChannelID
```

The channel's identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L48)

## DiscordInteractionChannel.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/init%28from%3A%29/)

## DiscordInteractionChannel.isAgeRestricted

```swift
let isAgeRestricted: Bool?
```

Whether this channel is age-restricted, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/isagerestricted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L62)

## DiscordInteractionChannel.lastMessageID

```swift
let lastMessageID: MessageID?
```

The last message reported by Discord, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/lastmessageid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L58)

## DiscordInteractionChannel.lastPinTimestamp

```swift
let lastPinTimestamp: String?
```

The ISO 8601 timestamp of the last pin, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/lastpintimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L60)

## DiscordInteractionChannel.name

```swift
let name: String?
```

The channel's name, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L52)

## DiscordInteractionChannel.parentID

```swift
let parentID: ChannelID?
```

The parent channel, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/parentid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L64)

## DiscordInteractionChannel.permissions

```swift
let permissions: DiscordPermissionBits?
```

The caller's effective permissions on this channel, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/permissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L54)

## DiscordInteractionChannel.position

```swift
let position: Int?
```

The channel sorting position, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/position/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L74)

## DiscordInteractionChannel.rateLimitPerUser

```swift
let rateLimitPerUser: Int?
```

Slowmode delay in seconds, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/ratelimitperuser/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L70)

## DiscordInteractionChannel.threadMetadata

```swift
let threadMetadata: ThreadMetadata?
```

Thread state, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/threadmetadata-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L76)

## DiscordInteractionChannel.ThreadMetadata

```swift
struct ThreadMetadata
```

Thread state included for a resolved thread.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/threadmetadata-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L23)

## DiscordInteractionChannel.ThreadMetadata.archiveTimestamp

```swift
let archiveTimestamp: String
```

The ISO 8601 archive status timestamp as supplied by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/threadmetadata-swift.struct/archivetimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L29)

## DiscordInteractionChannel.ThreadMetadata.autoArchiveDuration

```swift
let autoArchiveDuration: Int
```

Inactive minutes before the thread is hidden.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/threadmetadata-swift.struct/autoarchiveduration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L27)

## DiscordInteractionChannel.ThreadMetadata.creationTimestamp

```swift
let creationTimestamp: String?
```

The ISO 8601 creation timestamp, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/threadmetadata-swift.struct/creationtimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L35)

## DiscordInteractionChannel.ThreadMetadata.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/threadmetadata-swift.struct/init%28from%3A%29/)

## DiscordInteractionChannel.ThreadMetadata.isArchived

```swift
let isArchived: Bool
```

Whether the thread is archived.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/threadmetadata-swift.struct/isarchived/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L25)

## DiscordInteractionChannel.ThreadMetadata.isInvitable

```swift
let isInvitable: Bool?
```

Whether non-moderators can invite users to a private thread.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/threadmetadata-swift.struct/isinvitable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L33)

## DiscordInteractionChannel.ThreadMetadata.isLocked

```swift
let isLocked: Bool
```

Whether the thread is locked.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/threadmetadata-swift.struct/islocked/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L31)

## DiscordInteractionChannel.topic

```swift
let topic: String?
```

The channel topic, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/topic/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L72)

## DiscordInteractionChannel.type

```swift
let type: Int
```

The numeric channel type, including unknown codes.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionchannel/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L50)
