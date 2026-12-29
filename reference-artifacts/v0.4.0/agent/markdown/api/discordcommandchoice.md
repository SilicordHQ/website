# DiscordCommandChoice

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordcommandchoice/)

## DiscordCommandChoice

```swift
struct DiscordCommandChoice<Value> where Value : Sendable
```

A typed static choice for a string, integer, or number option.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandchoice/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L114)

## DiscordCommandChoice.init(name:value:)

```swift
init(name: DiscordCommandText, value: Value)
```

Creates a choice with a localized display label and an untranslated value.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandchoice/init%28name%3Avalue%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L121)

## DiscordCommandChoice.name

```swift
let name: DiscordCommandText
```

The choice label shown to the user, with optional translations.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandchoice/name/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L116)

## DiscordCommandChoice.value

```swift
let value: Value
```

The value submitted by Discord when the choice is selected.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandchoice/value/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L118)
