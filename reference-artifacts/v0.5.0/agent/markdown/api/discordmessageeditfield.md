# DiscordMessageEditField

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordmessageeditfield/)

## DiscordMessageEditField

```swift
enum DiscordMessageEditField<Value> where Value : Sendable
```

The three wire states of an optional, nullable message edit field.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageeditfield/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L22)

## DiscordMessageEditField.null

```swift
case null
```

Send a JSON null.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageeditfield/null/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L26)

## DiscordMessageEditField.omitted

```swift
case omitted
```

Do not send this key. Discord applies the field's omission behavior.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageeditfield/omitted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L24)

## DiscordMessageEditField.value(_:)

```swift
case value(Value)
```

Send the supplied value, including an empty string or array.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageeditfield/value%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L28)
