# DiscordApplicationCommandScope

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandscope/)

## DiscordApplicationCommandScope

```swift
enum DiscordApplicationCommandScope
```

The registration scope of a Discord application command.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandscope/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L4)

## DiscordApplicationCommandScope.global

```swift
case global
```

Global commands, including those usable outside a guild when configured.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandscope/global/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L6)

## DiscordApplicationCommandScope.guild(_:)

```swift
case guild(GuildID)
```

Commands registered only in the specified guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandscope/guild%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L8)
