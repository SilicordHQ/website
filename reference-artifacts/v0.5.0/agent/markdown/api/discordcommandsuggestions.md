# DiscordCommandSuggestions

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandsuggestions/)

## DiscordCommandSuggestions

```swift
enum DiscordCommandSuggestions<Value> where Value : Sendable
```

Whether an eligible argument accepts static choices or requests autocomplete.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandsuggestions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L128)

## DiscordCommandSuggestions.autocomplete

```swift
case autocomplete
```

Discord can send autocomplete interactions. Suggestions do not restrict submitted values.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandsuggestions/autocomplete/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L134)

## DiscordCommandSuggestions.choices(_:)

```swift
case choices([DiscordCommandChoice<Value>])
```

The selected value must come from the supplied choices.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandsuggestions/choices%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L132)

## DiscordCommandSuggestions.none

```swift
case none
```

The argument accepts free input without app-provided suggestions.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandsuggestions/none/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L130)
