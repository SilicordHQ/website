# DiscordGuildImage

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/)

## DiscordGuildImage

```swift
struct DiscordGuildImage
```

Image bytes for a guild icon, splash, banner, or role icon.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L28)

## DiscordGuildImage.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

Encodes Discord's base64 image data URI.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L46)

## DiscordGuildImage.Format

```swift
enum Format
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/format-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L29)

## DiscordGuildImage.Format.gif

```swift
case gif
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/format-swift.enum/gif/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L32)

## DiscordGuildImage.Format.init(rawValue:)

```swift
init?(rawValue: String)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/format-swift.enum/init%28rawvalue%3A%29/)

## DiscordGuildImage.Format.jpeg

```swift
case jpeg
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/format-swift.enum/jpeg/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L30)

## DiscordGuildImage.Format.png

```swift
case png
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/format-swift.enum/png/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L31)

## DiscordGuildImage.format

```swift
let format: Format
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/format-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L35)

## DiscordGuildImage.init(_:format:)

```swift
init(_ data: Data, format: Format) throws
```

Declares the image's media type without inspecting or transcoding the bytes.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildimage/init%28_%3Aformat%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L39)
