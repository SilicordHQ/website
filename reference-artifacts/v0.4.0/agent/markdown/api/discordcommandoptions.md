# DiscordCommandOptions

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordcommandoptions/)

## DiscordCommandOptions

```swift
enum DiscordCommandOptions
```

The mutually exclusive shapes of a slash command's top-level options.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandoptions/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L76)

## DiscordCommandOptions.arguments(_:)

```swift
case arguments([DiscordCommandArgument])
```

Arguments on a directly invocable slash command. An empty list means no arguments.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandoptions/arguments%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L78)

## DiscordCommandOptions.branches(_:)

```swift
case branches([DiscordCommandBranch])
```

Subcommands and groups. The root is not itself invocable.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandoptions/branches%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L80)
