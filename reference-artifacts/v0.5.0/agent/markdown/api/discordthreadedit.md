# DiscordThreadEdit

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/)

## DiscordThreadEdit

```swift
struct DiscordThreadEdit
```

Settings that can be changed through Modify Channel for an existing thread.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L2)

## DiscordThreadEdit.appliedTags

```swift
var appliedTags: [ForumTagID]?
```

A replacement tag list for a forum or media thread. An empty list removes all tags.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/appliedtags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L13)

## DiscordThreadEdit.archived

```swift
var archived: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/archived/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L4)

## DiscordThreadEdit.autoArchiveDuration

```swift
var autoArchiveDuration: Int?
```

Inactivity timeout in minutes.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/autoarchiveduration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L6)

## DiscordThreadEdit.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L24)

## DiscordThreadEdit.flags

```swift
var flags: DiscordChannelFlags?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L11)

## DiscordThreadEdit.init(name:)

```swift
init(name: String? = nil)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/init%28name%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L15)

## DiscordThreadEdit.invitable

```swift
var invitable: Bool?
```

Only applies to private threads.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/invitable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L9)

## DiscordThreadEdit.locked

```swift
var locked: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/locked/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L7)

## DiscordThreadEdit.name

```swift
var name: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L3)

## DiscordThreadEdit.rateLimitPerUser

```swift
var rateLimitPerUser: DiscordGuildField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadedit/ratelimitperuser/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEdit.swift#L10)
