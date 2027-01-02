# DiscordCommandChoice

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandchoice/)

## DiscordCommandChoice

```swift
struct DiscordCommandChoice<Value> where Value : Sendable
```

A typed static choice for a string, integer, or number option.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandchoice/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L114)

## DiscordCommandChoice.init(name:value:)

```swift
init(name: DiscordCommandText, value: Value)
```

Creates a choice with a localized display label and an untranslated value.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandchoice/init%28name%3Avalue%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L121)

## DiscordCommandChoice.name

```swift
let name: DiscordCommandText
```

The choice label shown to the user, with optional translations.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandchoice/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L116)

## DiscordCommandChoice.value

```swift
let value: Value
```

The value submitted by Discord when the choice is selected.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandchoice/value/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L118)
