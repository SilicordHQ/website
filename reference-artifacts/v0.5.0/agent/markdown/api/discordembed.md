# DiscordEmbed

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordembed/)

## DiscordEmbed

```swift
struct DiscordEmbed
```

An embed received on a message. This type is not a request body.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L4)

## DiscordEmbed.audio

```swift
let audio: Media?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/audio/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L106)

## DiscordEmbed.author

```swift
let author: Author?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/author-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L108)

## DiscordEmbed.Author

```swift
struct Author
```

The embed's author information, not the message author.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/author-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L63)

## DiscordEmbed.Author.customMirror

```swift
var customMirror: Mirror { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/author-swift.struct/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L76)

## DiscordEmbed.Author.debugDescription

```swift
var debugDescription: String { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/author-swift.struct/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L75)

## DiscordEmbed.Author.iconURL

```swift
let iconURL: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/author-swift.struct/iconurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L66)

## DiscordEmbed.Author.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/author-swift.struct/init%28from%3A%29/)

## DiscordEmbed.Author.name

```swift
let name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/author-swift.struct/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L64)

## DiscordEmbed.Author.proxyIconURL

```swift
let proxyIconURL: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/author-swift.struct/proxyiconurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L67)

## DiscordEmbed.Author.url

```swift
let url: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/author-swift.struct/url/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L65)

## DiscordEmbed.color

```swift
let color: Int?
```

The RGB color integer, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/color/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L101)

## DiscordEmbed.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L149)

## DiscordEmbed.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L147)

## DiscordEmbed.description

```swift
let description: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L97)

## DiscordEmbed.Field

```swift
struct Field
```

An entry in the embed's field list.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/field/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L80)

## DiscordEmbed.Field.customMirror

```swift
var customMirror: Mirror { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/field/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L91)

## DiscordEmbed.Field.debugDescription

```swift
var debugDescription: String { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/field/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L90)

## DiscordEmbed.Field.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/field/init%28from%3A%29/)

## DiscordEmbed.Field.isInline

```swift
let isInline: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/field/isinline/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L83)

## DiscordEmbed.Field.name

```swift
let name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/field/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L81)

## DiscordEmbed.Field.value

```swift
let value: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/field/value/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L82)

## DiscordEmbed.fields

```swift
let fields: [Field]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/fields/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L109)

## DiscordEmbed.flags

```swift
let flags: UInt64?
```

Raw embed flag bits, including unknown bits.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L111)

## DiscordEmbed.footer

```swift
let footer: Footer?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/footer-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L102)

## DiscordEmbed.Footer

```swift
struct Footer
```

Footer text and its optional icon.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/footer-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L6)

## DiscordEmbed.Footer.customMirror

```swift
var customMirror: Mirror { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/footer-swift.struct/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L18)

## DiscordEmbed.Footer.debugDescription

```swift
var debugDescription: String { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/footer-swift.struct/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L17)

## DiscordEmbed.Footer.iconURL

```swift
let iconURL: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/footer-swift.struct/iconurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L8)

## DiscordEmbed.Footer.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/footer-swift.struct/init%28from%3A%29/)

## DiscordEmbed.Footer.proxyIconURL

```swift
let proxyIconURL: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/footer-swift.struct/proxyiconurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L9)

## DiscordEmbed.Footer.text

```swift
let text: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/footer-swift.struct/text/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L7)

## DiscordEmbed.image

```swift
let image: Media?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/image/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L103)

## DiscordEmbed.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes the embed as received, including its optional ISO 8601 timestamp.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L119)

## DiscordEmbed.Media

```swift
struct Media
```

Media metadata supplied with an image, thumbnail, video, or audio embed.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L22)

## DiscordEmbed.Media.contentType

```swift
let contentType: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/contenttype/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L29)

## DiscordEmbed.Media.customMirror

```swift
var customMirror: Mirror { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L50)

## DiscordEmbed.Media.debugDescription

```swift
var debugDescription: String { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L49)

## DiscordEmbed.Media.description

```swift
let description: String?
```

Alternative text, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L34)

## DiscordEmbed.Media.flags

```swift
let flags: UInt64?
```

Raw media flag bits, including unknown bits.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L36)

## DiscordEmbed.Media.height

```swift
let height: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/height/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L27)

## DiscordEmbed.Media.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/init%28from%3A%29/)

## DiscordEmbed.Media.placeholder

```swift
let placeholder: String?
```

The ThumbHash preview, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/placeholder/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L31)

## DiscordEmbed.Media.placeholderVersion

```swift
let placeholderVersion: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/placeholderversion/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L32)

## DiscordEmbed.Media.proxyURL

```swift
let proxyURL: String?
```

The media proxy URL, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/proxyurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L26)

## DiscordEmbed.Media.url

```swift
let url: String?
```

The source URL, when supplied. May be signed or refer to an attachment.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/url/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L24)

## DiscordEmbed.Media.width

```swift
let width: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/media/width/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L28)

## DiscordEmbed.provider

```swift
let provider: Provider?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/provider-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L107)

## DiscordEmbed.Provider

```swift
struct Provider
```

The service that provided the embed.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/provider-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L54)

## DiscordEmbed.Provider.customMirror

```swift
var customMirror: Mirror { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/provider-swift.struct/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L59)

## DiscordEmbed.Provider.debugDescription

```swift
var debugDescription: String { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/provider-swift.struct/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L58)

## DiscordEmbed.Provider.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/provider-swift.struct/init%28from%3A%29/)

## DiscordEmbed.Provider.name

```swift
let name: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/provider-swift.struct/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L55)

## DiscordEmbed.Provider.url

```swift
let url: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/provider-swift.struct/url/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L56)

## DiscordEmbed.thumbnail

```swift
let thumbnail: Media?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/thumbnail/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L104)

## DiscordEmbed.timestamp

```swift
let timestamp: Date?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/timestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L99)

## DiscordEmbed.title

```swift
let title: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/title/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L94)

## DiscordEmbed.type

```swift
let type: String?
```

Discord's embed type, including unrecognized strings.

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L96)

## DiscordEmbed.url

```swift
let url: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/url/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L98)

## DiscordEmbed.video

```swift
let video: Media?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordembed/video/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmbed.swift#L105)
