# DiscordCommandBranch

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandbranch/)

## DiscordCommandBranch

```swift
enum DiscordCommandBranch
```

A top-level slash command branch. Groups may contain only subcommands.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandbranch/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L84)

## DiscordCommandBranch.group(name:description:subcommands:)

```swift
case group(name: DiscordCommandText, description: DiscordCommandText, subcommands: [DiscordSubcommand])
```

A named group of subcommands.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandbranch/group%28name%3Adescription%3Asubcommands%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L88)

## DiscordCommandBranch.subcommand(_:)

```swift
case subcommand(DiscordSubcommand)
```

A subcommand at the root of a slash command.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandbranch/subcommand%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L86)
