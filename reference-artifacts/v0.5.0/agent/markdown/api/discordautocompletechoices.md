# DiscordAutocompleteChoices

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordautocompletechoices/)

## DiscordAutocompleteChoices

```swift
enum DiscordAutocompleteChoices
```

Choices for the option that is currently being autocompleted.

[DocC](/reference/v0.5.0/documentation/silicord/discordautocompletechoices/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L207)

## DiscordAutocompleteChoices.empty

```swift
case empty
```

Acknowledge without suggestions, including for an option whose type is unknown.

[DocC](/reference/v0.5.0/documentation/silicord/discordautocompletechoices/empty/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L209)

## DiscordAutocompleteChoices.integers(_:)

```swift
case integers([DiscordCommandChoice<Int64>])
```

Exact integer suggestions for an integer option.

[DocC](/reference/v0.5.0/documentation/silicord/discordautocompletechoices/integers%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L213)

## DiscordAutocompleteChoices.numbers(_:)

```swift
case numbers([DiscordCommandChoice<Double>])
```

Numeric suggestions for a number option.

[DocC](/reference/v0.5.0/documentation/silicord/discordautocompletechoices/numbers%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L215)

## DiscordAutocompleteChoices.strings(_:)

```swift
case strings([DiscordCommandChoice<String>])
```

Suggestions for a string option.

[DocC](/reference/v0.5.0/documentation/silicord/discordautocompletechoices/strings%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L211)
