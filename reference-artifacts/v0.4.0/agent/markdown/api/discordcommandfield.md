# DiscordCommandField

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordcommandfield/)

## DiscordCommandField

```swift
enum DiscordCommandField<Value> where Value : Equatable, Value : Sendable
```

The wire states of an optional and nullable application command field.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandfield/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L2)

## DiscordCommandField.null

```swift
case null
```

Send or represent explicit JSON null.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandfield/null/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L6)

## DiscordCommandField.omitted

```swift
case omitted
```

Do not send the key, or Discord did not return it.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandfield/omitted/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L4)

## DiscordCommandField.value(_:)

```swift
case value(Value)
```

Send or represent the supplied value, including an empty collection.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandfield/value%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L8)
