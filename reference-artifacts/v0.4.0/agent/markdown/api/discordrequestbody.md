# DiscordRequestBody

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordrequestbody/)

## DiscordRequestBody

```swift
struct DiscordRequestBody
```

A serialized request body and its HTTP media type.

[DocC](/reference/v0.4.0/documentation/silicord/discordrequestbody/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRoute.swift#L114)

## DiscordRequestBody.init(_:contentType:)

```swift
init(_ data: Data, contentType: String) throws
```

Creates a body with caller-provided bytes and a media type.

[DocC](/reference/v0.4.0/documentation/silicord/discordrequestbody/init%28_%3Acontenttype%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRoute.swift#L119)

## DiscordRequestBody.json(_:)

```swift
static func json(_ value: some Encodable) throws -> DiscordRequestBody
```

Encodes a value as JSON using Foundation's default encoder.

[DocC](/reference/v0.4.0/documentation/silicord/discordrequestbody/json%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRoute.swift#L128)
