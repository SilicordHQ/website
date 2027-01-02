# DiscordCommandDeploymentError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommanddeploymenterror/)

## DiscordCommandDeploymentError

```swift
struct DiscordCommandDeploymentError
```

An explicit deploy stopped at an unsuccessful upsert or unusable REST response.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommanddeploymenterror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L128)

## DiscordCommandDeploymentError.completed

```swift
let completed: DiscordPreparedCommandRouter
```

A router bound to the commands confirmed and validated before the failure.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommanddeploymenterror/completed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L130)

## DiscordCommandDeploymentError.failedDefinition

```swift
let failedDefinition: DiscordApplicationCommandDefinition
```

The command whose upsert or returned record failed validation.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommanddeploymenterror/faileddefinition/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L132)

## DiscordCommandDeploymentError.underlyingError

```swift
let underlyingError: any Error
```

The original REST, cancellation, or binding error.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommanddeploymenterror/underlyingerror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L134)
