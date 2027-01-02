# DiscordAutocompleteResponder

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordautocompleteresponder/)

## DiscordAutocompleteResponder

```swift
struct DiscordAutocompleteResponder
```

A choice-only response capability for an autocomplete interaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordautocompleteresponder/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L245)

## DiscordAutocompleteResponder.respond(with:)

```swift
func respond(with choices: DiscordAutocompleteChoices) async throws
```

Acknowledges the interaction with up to 25 choices of the focused option's type.

[DocC](/reference/v0.5.0/documentation/silicord/discordautocompleteresponder/respond%28with%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L257)
