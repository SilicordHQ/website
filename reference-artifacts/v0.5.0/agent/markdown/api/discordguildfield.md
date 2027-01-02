# DiscordGuildField

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildfield/)

## DiscordGuildField

```swift
enum DiscordGuildField<Value> where Value : Sendable
```

A change to an optional, nullable guild resource setting.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildfield/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L4)

## DiscordGuildField.null

```swift
case null
```

Send explicit JSON null, applying Discord's behavior for that setting.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildfield/null/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L8)

## DiscordGuildField.omitted

```swift
case omitted
```

Leave the setting unchanged.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildfield/omitted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L6)

## DiscordGuildField.value(_:)

```swift
case value(Value)
```

Send a replacement value.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildfield/value%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L10)
