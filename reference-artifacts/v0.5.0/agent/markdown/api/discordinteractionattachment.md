# DiscordInteractionAttachment

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/)

## DiscordInteractionAttachment

```swift
struct DiscordInteractionAttachment
```

Metadata for a received Discord attachment. Decoding does not fetch the file.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L146)

## DiscordInteractionAttachment.contentType

```swift
let contentType: String?
```

The media type, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/contenttype/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L156)

## DiscordInteractionAttachment.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields, including signed URLs.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L198)

## DiscordInteractionAttachment.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided fields, including signed URLs.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L196)

## DiscordInteractionAttachment.description

```swift
let description: String?
```

The alternative text, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L154)

## DiscordInteractionAttachment.duration

```swift
let duration: Double?
```

Media duration in seconds, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/duration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L174)

## DiscordInteractionAttachment.filename

```swift
let filename: String
```

The filename on Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/filename/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L150)

## DiscordInteractionAttachment.flags

```swift
let flags: UInt64?
```

Attachment flag bits, including unknown bits, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L178)

## DiscordInteractionAttachment.height

```swift
let height: Int?
```

Image or video height, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/height/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L164)

## DiscordInteractionAttachment.id

```swift
let id: AttachmentID
```

The attachment's identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L148)

## DiscordInteractionAttachment.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/init%28from%3A%29/)

## DiscordInteractionAttachment.isEphemeral

```swift
let isEphemeral: Bool?
```

Whether Discord treats the attachment as ephemeral, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/isephemeral/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L172)

## DiscordInteractionAttachment.placeholder

```swift
let placeholder: String?
```

ThumbHash image preview, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/placeholder/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L168)

## DiscordInteractionAttachment.placeholderVersion

```swift
let placeholderVersion: Int?
```

The preview format version, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/placeholderversion/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L170)

## DiscordInteractionAttachment.proxyURL

```swift
let proxyURL: String?
```

The media proxy URL as supplied by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/proxyurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L162)

## DiscordInteractionAttachment.size

```swift
let size: UInt64
```

The file size in bytes.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/size/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L158)

## DiscordInteractionAttachment.title

```swift
let title: String?
```

The display title, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/title/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L152)

## DiscordInteractionAttachment.url

```swift
let url: String
```

The file URL as supplied by Discord. It may be signed or expire.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/url/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L160)

## DiscordInteractionAttachment.waveform

```swift
let waveform: String?
```

Base64-encoded audio waveform, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/waveform/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L176)

## DiscordInteractionAttachment.width

```swift
let width: Int?
```

Image or video width, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionattachment/width/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L166)
