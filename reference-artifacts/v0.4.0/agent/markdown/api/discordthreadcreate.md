# DiscordThreadCreate

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordthreadcreate/)

## DiscordThreadCreate

```swift
struct DiscordThreadCreate
```

Creation settings shared by message threads, standalone threads, and posts.

[DocC](/reference/v0.4.0/documentation/silicord/discordthreadcreate/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadRequests.swift#L2)

## DiscordThreadCreate.autoArchiveDuration

```swift
var autoArchiveDuration: Int?
```

Optional archive duration in minutes: 60, 1440, 4320, or 10080.

[DocC](/reference/v0.4.0/documentation/silicord/discordthreadcreate/autoarchiveduration/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadRequests.swift#L5)

## DiscordThreadCreate.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordthreadcreate/encode%28to%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadRequests.swift#L17)

## DiscordThreadCreate.init(name:autoArchiveDuration:rateLimitPerUser:)

```swift
init(name: String, autoArchiveDuration: Int? = nil, rateLimitPerUser: DiscordGuildField<Int> = .omitted)
```

[DocC](/reference/v0.4.0/documentation/silicord/discordthreadcreate/init%28name%3Aautoarchiveduration%3Aratelimitperuser%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadRequests.swift#L9)

## DiscordThreadCreate.name

```swift
var name: String
```

[DocC](/reference/v0.4.0/documentation/silicord/discordthreadcreate/name/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadRequests.swift#L3)

## DiscordThreadCreate.rateLimitPerUser

```swift
var rateLimitPerUser: DiscordGuildField<Int>
```

Slowmode in seconds (0...21600). Omission lets Discord apply its default.

[DocC](/reference/v0.4.0/documentation/silicord/discordthreadcreate/ratelimitperuser/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordThreadRequests.swift#L7)
