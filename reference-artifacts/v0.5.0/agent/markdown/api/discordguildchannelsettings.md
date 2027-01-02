# DiscordGuildChannelSettings

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/)

## DiscordGuildChannelSettings

```swift
struct DiscordGuildChannelSettings
```

Settings shared by create and modify guild channel requests.

Fields default to omission. Use explicit null only where Discord permits it for
the operation and channel type. Discord validates channel applicability, guild
features, effective permissions, and existing state.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L69)

## DiscordGuildChannelSettings.availableTags

```swift
var availableTags: DiscordGuildField<[DiscordForumTagEdit]>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/availabletags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L88)

## DiscordGuildChannelSettings.bitrate

```swift
var bitrate: DiscordGuildField<Int>
```

Voice or stage bitrate in bits per second.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/bitrate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L76)

## DiscordGuildChannelSettings.defaultAutoArchiveDuration

```swift
var defaultAutoArchiveDuration: DiscordGuildField<Int>
```

Default thread auto-archive duration in minutes.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/defaultautoarchiveduration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L86)

## DiscordGuildChannelSettings.defaultForumLayout

```swift
var defaultForumLayout: DiscordGuildField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/defaultforumlayout/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L93)

## DiscordGuildChannelSettings.defaultReactionEmoji

```swift
var defaultReactionEmoji: DiscordGuildField<DiscordDefaultReaction>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/defaultreactionemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L89)

## DiscordGuildChannelSettings.defaultSortOrder

```swift
var defaultSortOrder: DiscordGuildField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/defaultsortorder/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L92)

## DiscordGuildChannelSettings.defaultThreadRateLimitPerUser

```swift
var defaultThreadRateLimitPerUser: DiscordGuildField<Int>
```

Slowmode in seconds copied into newly created threads.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/defaultthreadratelimitperuser/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L91)

## DiscordGuildChannelSettings.flags

```swift
var flags: DiscordGuildField<DiscordChannelFlags>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L87)

## DiscordGuildChannelSettings.init()

```swift
init()
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/init%28%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L95)

## DiscordGuildChannelSettings.isNSFW

```swift
var isNSFW: DiscordGuildField<Bool>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/isnsfw/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L72)

## DiscordGuildChannelSettings.parentID

```swift
var parentID: DiscordGuildField<ChannelID>
```

The parent category. Null removes the existing parent on edit.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/parentid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L81)

## DiscordGuildChannelSettings.permissionOverwrites

```swift
var permissionOverwrites: DiscordGuildField<[DiscordChannelOverwriteEdit]>
```

A replacement list of overwrites, not a per-target patch.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/permissionoverwrites/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L79)

## DiscordGuildChannelSettings.position

```swift
var position: DiscordGuildField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/position/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L70)

## DiscordGuildChannelSettings.rateLimitPerUser

```swift
var rateLimitPerUser: DiscordGuildField<Int>
```

Slowmode interval in seconds.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/ratelimitperuser/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L74)

## DiscordGuildChannelSettings.rtcRegion

```swift
var rtcRegion: DiscordGuildField<String>
```

The voice region. Null restores automatic region selection.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/rtcregion/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L83)

## DiscordGuildChannelSettings.topic

```swift
var topic: DiscordGuildField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/topic/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L71)

## DiscordGuildChannelSettings.userLimit

```swift
var userLimit: DiscordGuildField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/userlimit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L77)

## DiscordGuildChannelSettings.videoQualityMode

```swift
var videoQualityMode: DiscordGuildField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelsettings/videoqualitymode/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L84)
