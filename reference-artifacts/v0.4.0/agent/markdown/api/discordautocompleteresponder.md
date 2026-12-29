# DiscordAutocompleteResponder

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteresponder/)

## DiscordAutocompleteResponder

```swift
struct DiscordAutocompleteResponder
```

A choice-only response capability for an autocomplete interaction.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteresponder/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L186)

## DiscordAutocompleteResponder.respond(with:)

```swift
func respond(with choices: DiscordAutocompleteChoices) async throws
```

Acknowledges the interaction with up to 25 choices of the focused option's type.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteresponder/respond%28with%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L198)
