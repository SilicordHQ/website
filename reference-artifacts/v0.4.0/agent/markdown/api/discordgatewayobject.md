# DiscordGatewayObject

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/)

## DiscordGatewayObject

```swift
struct DiscordGatewayObject
```

A nested Gateway resource without a dedicated Silicord model.

Checks object shape, not resource schemas, for fields such as embeds, polls, and components.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L4)

## DiscordGatewayObject.fields

```swift
let fields: [String : Value]
```

The object's fields by their original JSON keys.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/fields/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L53)

## DiscordGatewayObject.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes a JSON object.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L56)

## DiscordGatewayObject.Value

```swift
enum Value
```

A nested JSON value. Integer values in the signed or unsigned 64-bit
range are preserved; other numbers use Double precision.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L7)

## DiscordGatewayObject.Value.array(_:)

```swift
case array([Value])
```

A JSON array in wire order.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/array%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L21)

## DiscordGatewayObject.Value.boolean(_:)

```swift
case boolean(Bool)
```

A JSON boolean.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/boolean%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L11)

## DiscordGatewayObject.Value.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes a JSON value without converting Snowflake strings or 64-bit integers.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L26)

## DiscordGatewayObject.Value.integer(_:)

```swift
case integer(Int64)
```

A JSON integer in the signed 64-bit range.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/integer%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L13)

## DiscordGatewayObject.Value.null

```swift
case null
```

JSON null.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/null/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L9)

## DiscordGatewayObject.Value.number(_:)

```swift
case number(Double)
```

A JSON number not represented by either integer case.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/number%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L17)

## DiscordGatewayObject.Value.object(_:)

```swift
case object(DiscordGatewayObject)
```

A JSON object.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/object%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L23)

## DiscordGatewayObject.Value.string(_:)

```swift
case string(String)
```

A JSON string.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/string%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L19)

## DiscordGatewayObject.Value.unsignedInteger(_:)

```swift
case unsignedInteger(UInt64)
```

A nonnegative JSON integer above Int64.max, up to UInt64.max.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayobject/value/unsignedinteger%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayObject.swift#L15)
