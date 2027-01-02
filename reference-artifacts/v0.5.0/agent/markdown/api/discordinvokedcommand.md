# DiscordInvokedCommand

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinvokedcommand/)

## DiscordInvokedCommand

```swift
struct DiscordInvokedCommand
```

The invoked command's registration identity, separate from where it was invoked.

[DocC](/reference/v0.5.0/documentation/silicord/discordinvokedcommand/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L88)

## DiscordInvokedCommand.id

```swift
let id: ApplicationCommandID
```

The registered command's identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordinvokedcommand/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L90)

## DiscordInvokedCommand.kind

```swift
let kind: DiscordApplicationCommand.Kind
```

The command type.

[DocC](/reference/v0.5.0/documentation/silicord/discordinvokedcommand/kind/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L94)

## DiscordInvokedCommand.name

```swift
let name: String
```

The canonical command name.

[DocC](/reference/v0.5.0/documentation/silicord/discordinvokedcommand/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L92)

## DiscordInvokedCommand.registrationScope

```swift
let registrationScope: DiscordApplicationCommandScope
```

The command's registration scope. A global command can be invoked from a guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordinvokedcommand/registrationscope/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L96)

## DiscordInvokedCommand.version

```swift
let version: ApplicationCommandVersion?
```

The command revision, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinvokedcommand/version/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L98)
