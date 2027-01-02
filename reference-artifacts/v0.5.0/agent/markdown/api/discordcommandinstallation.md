# DiscordCommandInstallation

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandinstallation/)

## DiscordCommandInstallation

```swift
enum DiscordCommandInstallation
```

Where the application can be installed for a global command.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandinstallation/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L16)

## DiscordCommandInstallation.guild

```swift
case guild
```

An installation to a server.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandinstallation/guild/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L18)

## DiscordCommandInstallation.init(rawValue:)

```swift
init?(rawValue: Int)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandinstallation/init%28rawvalue%3A%29/)

## DiscordCommandInstallation.user

```swift
case user
```

An installation to a user account.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandinstallation/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L20)
