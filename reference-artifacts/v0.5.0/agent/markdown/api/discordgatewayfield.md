# DiscordGatewayField

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayfield/)

## DiscordGatewayField

```swift
enum DiscordGatewayField<Value> where Value : Equatable, Value : Sendable
```

The wire states of a Gateway field that can be both omitted and null.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayfield/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L4)

## DiscordGatewayField.null

```swift
case null
```

Discord supplied an explicit JSON null.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayfield/null/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L8)

## DiscordGatewayField.omitted

```swift
case omitted
```

Discord did not supply this field.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayfield/omitted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L6)

## DiscordGatewayField.value(_:)

```swift
case value(Value)
```

Discord supplied a non-null value, which may be empty.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayfield/value%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayMessageEvents.swift#L10)
