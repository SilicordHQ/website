# DiscordSubcommand

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordsubcommand/)

## DiscordSubcommand

```swift
struct DiscordSubcommand
```

An invocable subcommand, either directly under a command or within a group.

[DocC](/reference/v0.4.0/documentation/silicord/discordsubcommand/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L92)

## DiscordSubcommand.arguments

```swift
let arguments: [DiscordCommandArgument]
```

Arguments in display order, with required arguments first.

[DocC](/reference/v0.4.0/documentation/silicord/discordsubcommand/arguments/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L98)

## DiscordSubcommand.description

```swift
let description: DiscordCommandText
```

The description shown by the command picker.

[DocC](/reference/v0.4.0/documentation/silicord/discordsubcommand/description/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L96)

## DiscordSubcommand.init(name:description:arguments:)

```swift
init(name: DiscordCommandText, description: DiscordCommandText, arguments: [DiscordCommandArgument] = [])
```

Creates a subcommand with no additional nesting.

[DocC](/reference/v0.4.0/documentation/silicord/discordsubcommand/init%28name%3Adescription%3Aarguments%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L101)

## DiscordSubcommand.name

```swift
let name: DiscordCommandText
```

The canonical name and translations.

[DocC](/reference/v0.4.0/documentation/silicord/discordsubcommand/name/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L94)
