# DiscordCommandRegistration

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandregistration/)

## DiscordCommandRegistration

```swift
struct DiscordCommandRegistration
```

The identity of a command already registered with Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandregistration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L77)

## DiscordCommandRegistration.applicationID

```swift
let applicationID: ApplicationID
```

The owning application.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandregistration/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L79)

## DiscordCommandRegistration.commandID

```swift
let commandID: ApplicationCommandID
```

The ID Discord assigned to the command.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandregistration/commandid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L81)

## DiscordCommandRegistration.init(_:)

```swift
init?(_ command: DiscordApplicationCommand)
```

Uses a command record from Discord. Returns nil for unrecognized command kinds.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandregistration/init%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L102)

## DiscordCommandRegistration.init(applicationID:commandID:scope:name:kind:)

```swift
init(applicationID: ApplicationID, commandID: ApplicationCommandID, scope: DiscordApplicationCommandScope, name: String, kind: DiscordApplicationCommand.Kind)
```

Supplies IDs from previously saved registration data. No REST request verifies them.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandregistration/init%28applicationid%3Acommandid%3Ascope%3Aname%3Akind%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L90)

## DiscordCommandRegistration.kind

```swift
let kind: DiscordApplicationCommand.Kind
```

The registered command kind.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandregistration/kind/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L87)

## DiscordCommandRegistration.name

```swift
let name: String
```

The canonical command name.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandregistration/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L85)

## DiscordCommandRegistration.scope

```swift
let scope: DiscordApplicationCommandScope
```

Where the command is registered, not where it was invoked.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandregistration/scope/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L83)
