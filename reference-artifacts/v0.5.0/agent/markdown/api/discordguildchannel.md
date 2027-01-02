# DiscordGuildChannel

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/)

## DiscordGuildChannel

```swift
struct DiscordGuildChannel
```

Data reported for a non-thread guild channel, including categories.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L117)

## DiscordGuildChannel.appPermissions

```swift
let appPermissions: DiscordPermissionBits?
```

Computed app permissions, when included in resolved interaction data.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/apppermissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L138)

## DiscordGuildChannel.defaultAutoArchiveDuration

```swift
let defaultAutoArchiveDuration: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/defaultautoarchiveduration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L133)

## DiscordGuildChannel.defaultThreadRateLimitPerUser

```swift
let defaultThreadRateLimitPerUser: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/defaultthreadratelimitperuser/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L134)

## DiscordGuildChannel.forum

```swift
let forum: DiscordChannelForumSettings?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/forum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L140)

## DiscordGuildChannel.isNSFW

```swift
let isNSFW: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/isnsfw/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L126)

## DiscordGuildChannel.LastActivity

```swift
enum LastActivity
```

The ID reported as the channel's last activity. The resource may no longer exist.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/lastactivity-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L119)

## DiscordGuildChannel.LastActivity.message(_:)

```swift
case message(MessageID)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/lastactivity-swift.enum/message%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L120)

## DiscordGuildChannel.LastActivity.thread(_:)

```swift
case thread(ChannelID)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/lastactivity-swift.enum/thread%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L121)

## DiscordGuildChannel.lastActivity

```swift
let lastActivity: LastActivity?
```

The last message, or the last thread for forum and media channels.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/lastactivity-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L130)

## DiscordGuildChannel.lastPinTimestamp

```swift
var lastPinTimestamp: Date? { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/lastpintimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L131)

## DiscordGuildChannel.parentID

```swift
let parentID: ChannelID?
```

The parent category, if any. Categories do not themselves have a parent.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/parentid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L128)

## DiscordGuildChannel.permissionOverwrites

```swift
let permissionOverwrites: [DiscordChannelPermissionOverwrite]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/permissionoverwrites/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L125)

## DiscordGuildChannel.permissions

```swift
let permissions: DiscordPermissionBits?
```

Computed invoker permissions, when included in resolved interaction data.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/permissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L136)

## DiscordGuildChannel.position

```swift
let position: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/position/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L124)

## DiscordGuildChannel.rateLimitPerUser

```swift
let rateLimitPerUser: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/ratelimitperuser/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L132)

## DiscordGuildChannel.voice

```swift
let voice: DiscordChannelVoiceSettings?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannel/voice/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L139)
