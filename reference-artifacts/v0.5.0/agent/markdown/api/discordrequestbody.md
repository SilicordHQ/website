# DiscordRequestBody

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrequestbody/)

## DiscordRequestBody

```swift
struct DiscordRequestBody
```

A serialized request body and its HTTP media type.

[DocC](/reference/v0.5.0/documentation/silicord/discordrequestbody/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRoute.swift#L114)

## DiscordRequestBody.init(_:contentType:)

```swift
init(_ data: Data, contentType: String) throws
```

Creates a body with caller-provided bytes and a media type.

[DocC](/reference/v0.5.0/documentation/silicord/discordrequestbody/init%28_%3Acontenttype%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRoute.swift#L119)

## DiscordRequestBody.json(_:)

```swift
static func json(_ value: some Encodable) throws -> DiscordRequestBody
```

Encodes a value as JSON using Foundation's default encoder.

[DocC](/reference/v0.5.0/documentation/silicord/discordrequestbody/json%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRoute.swift#L128)
