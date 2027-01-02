# DiscordThreadMetadata

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/)

## DiscordThreadMetadata

```swift
struct DiscordThreadMetadata
```

Archive and invitation settings reported in a thread payload.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L88)

## DiscordThreadMetadata.archiveCursor

```swift
var archiveCursor: DiscordThreadArchiveCursor? { get }
```

The exact timestamp to use when paging through public or private archives.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/archivecursor/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L94)

## DiscordThreadMetadata.archived

```swift
let archived: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/archived/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L89)

## DiscordThreadMetadata.archiveTimestamp

```swift
var archiveTimestamp: Date? { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/archivetimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L92)

## DiscordThreadMetadata.autoArchiveDuration

```swift
let autoArchiveDuration: Int?
```

Inactivity timeout in minutes.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/autoarchiveduration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L91)

## DiscordThreadMetadata.creationTimestamp

```swift
var creationTimestamp: Date? { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/creationtimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L98)

## DiscordThreadMetadata.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/init%28from%3A%29/)

## DiscordThreadMetadata.invitable

```swift
let invitable: Bool?
```

Whether non-moderators can invite other users to a private thread.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/invitable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L97)

## DiscordThreadMetadata.locked

```swift
let locked: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmetadata/locked/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L95)
