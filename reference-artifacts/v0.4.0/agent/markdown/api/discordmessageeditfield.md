# DiscordMessageEditField

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordmessageeditfield/)

## DiscordMessageEditField

```swift
enum DiscordMessageEditField<Value> where Value : Sendable
```

The three wire states of an optional, nullable message edit field.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessageeditfield/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L22)

## DiscordMessageEditField.null

```swift
case null
```

Send a JSON null.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessageeditfield/null/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L26)

## DiscordMessageEditField.omitted

```swift
case omitted
```

Do not send this key. Discord applies the field's omission behavior.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessageeditfield/omitted/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L24)

## DiscordMessageEditField.value(_:)

```swift
case value(Value)
```

Send the supplied value, including an empty string or array.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessageeditfield/value%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L28)
