# DiscordEmojiImage

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/)

## DiscordEmojiImage

```swift
struct DiscordEmojiImage
```

Encoded file data for a custom emoji upload.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L87)

## DiscordEmojiImage.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

Encodes a base64 data URI with the declared image media type.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L117)

## DiscordEmojiImage.Format

```swift
enum Format
```

Image formats supported by Discord's emoji upload endpoints.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/format-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L89)

## DiscordEmojiImage.Format.avif

```swift
case avif
```

AVIF (image/avif).

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/format-swift.enum/avif/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L99)

## DiscordEmojiImage.Format.gif

```swift
case gif
```

GIF (image/gif).

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/format-swift.enum/gif/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L95)

## DiscordEmojiImage.Format.init(rawValue:)

```swift
init?(rawValue: String)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/format-swift.enum/init%28rawvalue%3A%29/)

## DiscordEmojiImage.Format.jpeg

```swift
case jpeg
```

JPEG (image/jpeg).

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/format-swift.enum/jpeg/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L91)

## DiscordEmojiImage.Format.png

```swift
case png
```

PNG (image/png).

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/format-swift.enum/png/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L93)

## DiscordEmojiImage.Format.webp

```swift
case webp
```

WebP (image/webp).

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/format-swift.enum/webp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L97)

## DiscordEmojiImage.format

```swift
let format: Format
```

The declared media format of the file.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/format-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L103)

## DiscordEmojiImage.init(_:format:)

```swift
init(_ data: Data, format: Format) throws
```

Creates an upload from the bytes of a 128×128 image in the given format.

Rejects empty files and files larger than 256 KiB before base64 encoding.
It does not inspect, resize, or transcode the image. Discord validates the file.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojiimage/init%28_%3Aformat%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L110)
