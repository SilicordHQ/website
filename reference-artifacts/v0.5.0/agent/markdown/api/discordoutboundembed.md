# DiscordOutboundEmbed

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/)

## DiscordOutboundEmbed

```swift
struct DiscordOutboundEmbed
```

A rich embed for an outgoing JSON payload, separate from received ``DiscordEmbed`` values.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L4)

## DiscordOutboundEmbed.author

```swift
let author: Author?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/author-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L98)

## DiscordOutboundEmbed.Author

```swift
struct Author
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/author-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L24)

## DiscordOutboundEmbed.Author.customMirror

```swift
var customMirror: Mirror { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/author-swift.struct/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L43)

## DiscordOutboundEmbed.Author.debugDescription

```swift
var debugDescription: String { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/author-swift.struct/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L42)

## DiscordOutboundEmbed.Author.iconURL

```swift
let iconURL: String?
```

An HTTP(S) URL or attachment reference.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/author-swift.struct/iconurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L29)

## DiscordOutboundEmbed.Author.init(name:url:iconURL:)

```swift
init(name: String, url: String? = nil, iconURL: String? = nil)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/author-swift.struct/init%28name%3Aurl%3Aiconurl%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L31)

## DiscordOutboundEmbed.Author.name

```swift
let name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/author-swift.struct/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L25)

## DiscordOutboundEmbed.Author.url

```swift
let url: String?
```

The author's HTTP(S) link.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/author-swift.struct/url/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L27)

## DiscordOutboundEmbed.color

```swift
let color: Int?
```

The RGB color integer.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/color/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L92)

## DiscordOutboundEmbed.customMirror

```swift
var customMirror: Mirror { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L211)

## DiscordOutboundEmbed.debugDescription

```swift
var debugDescription: String { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L210)

## DiscordOutboundEmbed.description

```swift
let description: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L88)

## DiscordOutboundEmbed.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

Encodes Discord's rich embed object, with timestamps as ISO 8601 UTC strings to millisecond precision.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L193)

## DiscordOutboundEmbed.Field

```swift
struct Field
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/field/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L46)

## DiscordOutboundEmbed.Field.customMirror

```swift
var customMirror: Mirror { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/field/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L63)

## DiscordOutboundEmbed.Field.debugDescription

```swift
var debugDescription: String { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/field/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L62)

## DiscordOutboundEmbed.Field.init(name:value:isInline:)

```swift
init(name: String, value: String, isInline: Bool? = nil)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/field/init%28name%3Avalue%3Aisinline%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L51)

## DiscordOutboundEmbed.Field.isInline

```swift
let isInline: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/field/isinline/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L49)

## DiscordOutboundEmbed.Field.name

```swift
let name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/field/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L47)

## DiscordOutboundEmbed.Field.value

```swift
let value: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/field/value/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L48)

## DiscordOutboundEmbed.fields

```swift
let fields: [Field]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/fields/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L99)

## DiscordOutboundEmbed.footer

```swift
let footer: Footer?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/footer-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L93)

## DiscordOutboundEmbed.Footer

```swift
struct Footer
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/footer-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L5)

## DiscordOutboundEmbed.Footer.customMirror

```swift
var customMirror: Mirror { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/footer-swift.struct/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L21)

## DiscordOutboundEmbed.Footer.debugDescription

```swift
var debugDescription: String { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/footer-swift.struct/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L20)

## DiscordOutboundEmbed.Footer.iconURL

```swift
let iconURL: String?
```

An HTTP(S) URL or attachment reference.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/footer-swift.struct/iconurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L8)

## DiscordOutboundEmbed.Footer.init(text:iconURL:)

```swift
init(text: String, iconURL: String? = nil)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/footer-swift.struct/init%28text%3Aiconurl%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L10)

## DiscordOutboundEmbed.Footer.text

```swift
let text: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/footer-swift.struct/text/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L6)

## DiscordOutboundEmbed.imageURL

```swift
let imageURL: String?
```

An HTTP(S) URL or attachment reference.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/imageurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L95)

## DiscordOutboundEmbed.init(title:description:url:timestamp:color:footer:imageURL:thumbnailURL:author:fields:)

```swift
init(title: String? = nil, description: String? = nil, url: String? = nil, timestamp: Date? = nil, color: Int? = nil, footer: Footer? = nil, imageURL: String? = nil, thumbnailURL: String? = nil, author: Author? = nil, fields: [Field]? = nil) throws
```

Creates an embed, checking its sizes and the documented URL schemes.

Lengths count Unicode scalars excluding leading and trailing whitespace.
Encoding preserves the original text and field order. Discord still
validates URL syntax and the overall message when the payload is sent.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/init%28title%3Adescription%3Aurl%3Atimestamp%3Acolor%3Afooter%3Aimageurl%3Athumbnailurl%3Aauthor%3Afields%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L108)

## DiscordOutboundEmbed.thumbnailURL

```swift
let thumbnailURL: String?
```

An HTTP(S) URL or attachment reference.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/thumbnailurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L97)

## DiscordOutboundEmbed.timestamp

```swift
let timestamp: Date?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/timestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L90)

## DiscordOutboundEmbed.title

```swift
let title: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/title/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L87)

## DiscordOutboundEmbed.url

```swift
let url: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/url/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L89)

## DiscordOutboundEmbed.validate(_:)

```swift
static func validate(_ embeds: [`Self`]) throws
```

Checks the complete embed array for a message before encoding it.

A message can contain up to 10 embeds with at most 6,000 combined text
characters. Encoding embeds individually does not check these shared limits.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L157)

## DiscordOutboundEmbed.ValidationError

```swift
enum ValidationError
```

An outbound embed value or embed array failed local validation.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L67)

## DiscordOutboundEmbed.ValidationError.authorNameTooLong

```swift
case authorNameTooLong
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/authornametoolong/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L71)

## DiscordOutboundEmbed.ValidationError.descriptionTooLong

```swift
case descriptionTooLong
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/descriptiontoolong/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L69)

## DiscordOutboundEmbed.ValidationError.fieldNameTooLong(index:)

```swift
case fieldNameTooLong(index: Int)
```

The zero-based index of the overlong field name.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/fieldnametoolong%28index%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L74)

## DiscordOutboundEmbed.ValidationError.fieldValueTooLong(index:)

```swift
case fieldValueTooLong(index: Int)
```

The zero-based index of the overlong field value.

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/fieldvaluetoolong%28index%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L76)

## DiscordOutboundEmbed.ValidationError.footerTextTooLong

```swift
case footerTextTooLong
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/footertexttoolong/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L70)

## DiscordOutboundEmbed.ValidationError.invalidAuthorIconURLScheme

```swift
case invalidAuthorIconURLScheme
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/invalidauthoriconurlscheme/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L80)

## DiscordOutboundEmbed.ValidationError.invalidAuthorURLScheme

```swift
case invalidAuthorURLScheme
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/invalidauthorurlscheme/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L79)

## DiscordOutboundEmbed.ValidationError.invalidFooterIconURLScheme

```swift
case invalidFooterIconURLScheme
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/invalidfootericonurlscheme/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L78)

## DiscordOutboundEmbed.ValidationError.invalidImageURLScheme

```swift
case invalidImageURLScheme
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/invalidimageurlscheme/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L81)

## DiscordOutboundEmbed.ValidationError.invalidThumbnailURLScheme

```swift
case invalidThumbnailURLScheme
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/invalidthumbnailurlscheme/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L82)

## DiscordOutboundEmbed.ValidationError.invalidTimestamp

```swift
case invalidTimestamp
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/invalidtimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L77)

## DiscordOutboundEmbed.ValidationError.titleTooLong

```swift
case titleTooLong
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/titletoolong/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L68)

## DiscordOutboundEmbed.ValidationError.tooManyEmbeds

```swift
case tooManyEmbeds
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/toomanyembeds/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L83)

## DiscordOutboundEmbed.ValidationError.tooManyFields

```swift
case tooManyFields
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/toomanyfields/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L72)

## DiscordOutboundEmbed.ValidationError.totalTextTooLong

```swift
case totalTextTooLong
```

[DocC](/reference/v0.5.0/documentation/silicord/discordoutboundembed/validationerror/totaltexttoolong/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordOutboundEmbed.swift#L84)
