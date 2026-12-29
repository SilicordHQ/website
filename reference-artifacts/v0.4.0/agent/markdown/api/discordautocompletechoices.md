# DiscordAutocompleteChoices

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordautocompletechoices/)

## DiscordAutocompleteChoices

```swift
enum DiscordAutocompleteChoices
```

Choices for the option that is currently being autocompleted.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompletechoices/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L148)

## DiscordAutocompleteChoices.empty

```swift
case empty
```

Acknowledge without suggestions, including for an option whose type is unknown.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompletechoices/empty/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L150)

## DiscordAutocompleteChoices.integers(_:)

```swift
case integers([DiscordCommandChoice<Int64>])
```

Exact integer suggestions for an integer option.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompletechoices/integers%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L154)

## DiscordAutocompleteChoices.numbers(_:)

```swift
case numbers([DiscordCommandChoice<Double>])
```

Numeric suggestions for a number option.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompletechoices/numbers%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L156)

## DiscordAutocompleteChoices.strings(_:)

```swift
case strings([DiscordCommandChoice<String>])
```

Suggestions for a string option.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompletechoices/strings%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L152)
