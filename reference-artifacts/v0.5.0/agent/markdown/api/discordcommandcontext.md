# DiscordCommandContext

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandcontext/)

## DiscordCommandContext

```swift
enum DiscordCommandContext
```

Where a global command can be invoked.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandcontext/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L24)

## DiscordCommandContext.botDM

```swift
case botDM
```

In a DM with the application's bot.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandcontext/botdm/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L28)

## DiscordCommandContext.guild

```swift
case guild
```

In a server.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandcontext/guild/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L26)

## DiscordCommandContext.init(rawValue:)

```swift
init?(rawValue: Int)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandcontext/init%28rawvalue%3A%29/)

## DiscordCommandContext.privateChannel

```swift
case privateChannel
```

In a group DM or a DM other than with the application's bot. Requires user install.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandcontext/privatechannel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L30)
