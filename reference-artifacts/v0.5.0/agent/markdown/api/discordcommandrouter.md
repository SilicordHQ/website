# DiscordCommandRouter

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandrouter/)

## DiscordCommandRouter

```swift
struct DiscordCommandRouter
```

Validated command definitions and handlers, not yet bound to registered IDs.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandrouter/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L138)

## DiscordCommandRouter.applicationID

```swift
let applicationID: ApplicationID
```

The application whose command IDs this router accepts.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandrouter/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L140)

## DiscordCommandRouter.definitions

```swift
let definitions: [DiscordApplicationCommandDefinition]
```

Definitions in deployment order.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandrouter/definitions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L142)

## DiscordCommandRouter.deploy(using:in:)

```swift
func deploy(using rest: DiscordRESTClient, in scope: DiscordApplicationCommandScope) async throws -> DiscordPreparedCommandRouter
```

Upserts definitions in order in one scope, without deleting other commands.

On failure, writes stop without rollback. `DiscordCommandDeploymentError.completed`
contains confirmed bindings. After an unconfirmed write, reconcile with REST.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandrouter/deploy%28using%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L182)

## DiscordCommandRouter.init(applicationID:routes:)

```swift
init(applicationID: ApplicationID, routes: [DiscordCommandRoute]) throws
```

Validates definitions and handler paths. Scope-specific installation settings are checked at deploy time.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandrouter/init%28applicationid%3Aroutes%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L147)

## DiscordCommandRouter.prepare(registrations:)

```swift
func prepare(registrations: [DiscordCommandRegistration]) throws -> DiscordPreparedCommandRouter
```

Binds existing registered IDs without contacting Discord. A subset is allowed.

Supply only records matching the definitions used by this process. Bindings can
cover multiple guilds and global commands; unwired IDs will not be routed.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandrouter/prepare%28registrations%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L170)
