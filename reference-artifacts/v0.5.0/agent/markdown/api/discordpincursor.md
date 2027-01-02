# DiscordPinCursor

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordpincursor/)

## DiscordPinCursor

```swift
struct DiscordPinCursor
```

An ISO 8601 pin timestamp used to request the next page of channel pins.

[DocC](/reference/v0.5.0/documentation/silicord/discordpincursor/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessagePins.swift#L4)

## DiscordPinCursor.date

```swift
let date: Date
```

The represented point in time.

[DocC](/reference/v0.5.0/documentation/silicord/discordpincursor/date/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessagePins.swift#L8)

## DiscordPinCursor.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes Discord's ISO 8601 timestamp string.

[DocC](/reference/v0.5.0/documentation/silicord/discordpincursor/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessagePins.swift#L22)

## DiscordPinCursor.init(timestamp:)

```swift
init?(timestamp: String)
```

Restores a cursor from a previously saved ISO 8601 timestamp.

[DocC](/reference/v0.5.0/documentation/silicord/discordpincursor/init%28timestamp%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessagePins.swift#L16)

## DiscordPinCursor.timestamp

```swift
let timestamp: String
```

The exact timestamp text, including any fractional seconds and UTC offset.

[DocC](/reference/v0.5.0/documentation/silicord/discordpincursor/timestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessagePins.swift#L6)
