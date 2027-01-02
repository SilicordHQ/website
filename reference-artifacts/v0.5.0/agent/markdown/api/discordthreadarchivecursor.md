# DiscordThreadArchiveCursor

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordthreadarchivecursor/)

## DiscordThreadArchiveCursor

```swift
struct DiscordThreadArchiveCursor
```

An exact ISO 8601 archive timestamp for public and private archive queries.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadarchivecursor/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L4)

## DiscordThreadArchiveCursor.date

```swift
var date: Date { get }
```

The point in time for display or comparison, not for cursor serialization.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadarchivecursor/date/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L8)

## DiscordThreadArchiveCursor.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadarchivecursor/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L20)

## DiscordThreadArchiveCursor.init(timestamp:)

```swift
init?(timestamp: String)
```

Restores a cursor from saved timestamp text.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadarchivecursor/init%28timestamp%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L15)

## DiscordThreadArchiveCursor.timestamp

```swift
var timestamp: String { get }
```

Discord's timestamp text, including all fractional digits and the offset.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadarchivecursor/timestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadModels.swift#L6)
