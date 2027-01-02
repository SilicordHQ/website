# DiscordGatewayUnknownPayload

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayunknownpayload/)

## DiscordGatewayUnknownPayload

```swift
struct DiscordGatewayUnknownPayload
```

A retained JSON body for an unsupported dispatch. The wire values have not been reserialized.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayunknownpayload/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L152)

## DiscordGatewayUnknownPayload.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits the retained JSON.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayunknownpayload/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L177)

## DiscordGatewayUnknownPayload.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits the retained JSON.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayunknownpayload/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L174)

## DiscordGatewayUnknownPayload.decode(_:)

```swift
func decode<Value>(_ type: Value.Type) throws(DecodeError) -> Value where Value : Decodable
```

Decodes the dispatch body (not the envelope) as a caller-defined value.

The original numeric precision is available to the decoder. A JSON null can
be decoded with an Optional type. Errors do not include the body or its keys.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayunknownpayload/decode%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L165)

## DiscordGatewayUnknownPayload.DecodeError

```swift
enum DecodeError
```

The supplied type did not decode from the JSON dispatch body.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayunknownpayload/decodeerror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L156)

## DiscordGatewayUnknownPayload.DecodeError.incompatiblePayload

```swift
case incompatiblePayload
```

The body did not match the requested type. The underlying error is not retained.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayunknownpayload/decodeerror/incompatiblepayload/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L158)
