# DiscordCommandRouterError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandroutererror/)

## DiscordCommandRouterError

```swift
enum DiscordCommandRouterError
```

A router definition or registration mismatch found before routing.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroutererror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L112)

## DiscordCommandRouterError.duplicateDefinition

```swift
case duplicateDefinition
```

Two definitions used the same canonical name and command kind.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroutererror/duplicatedefinition/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L114)

## DiscordCommandRouterError.duplicateRegistration

```swift
case duplicateRegistration
```

A command ID or a canonical command in a registration scope was bound more than once.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroutererror/duplicateregistration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L124)

## DiscordCommandRouterError.invalidAutocompleteOption

```swift
case invalidAutocompleteOption
```

An autocomplete handler did not refer to an autocomplete-enabled argument.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroutererror/invalidautocompleteoption/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L120)

## DiscordCommandRouterError.invalidRegistration

```swift
case invalidRegistration
```

A registration did not correspond to this router's application and definitions.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroutererror/invalidregistration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L122)

## DiscordCommandRouterError.invalidSlashPath

```swift
case invalidSlashPath
```

A slash path was missing, duplicated, or not invocable in the definition.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroutererror/invalidslashpath/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L118)

## DiscordCommandRouterError.wrongHandlerKind

```swift
case wrongHandlerKind
```

The supplied handler kind did not match the command definition.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroutererror/wronghandlerkind/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L116)
