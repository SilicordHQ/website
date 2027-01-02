# DiscordCommandRoute

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandroute/)

## DiscordCommandRoute

```swift
struct DiscordCommandRoute
```

Connects one application command definition to its handlers.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroute/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L42)

## DiscordCommandRoute.message(_:acknowledgment:handler:)

```swift
static func message(_ definition: DiscordApplicationCommandDefinition, acknowledgment: DiscordCommandAcknowledgment = .manual, handler: @escaping DiscordInteractionHandlers.Message) -> DiscordCommandRoute
```

Supplies a handler for a message context menu definition.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroute/message%28_%3Aacknowledgment%3Ahandler%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L68)

## DiscordCommandRoute.slash(_:handlers:)

```swift
static func slash(_ definition: DiscordApplicationCommandDefinition, handlers: [DiscordSlashCommandRoute]) -> DiscordCommandRoute
```

Supplies handlers for the invocable paths of a slash definition.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroute/slash%28_%3Ahandlers%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L53)

## DiscordCommandRoute.user(_:acknowledgment:handler:)

```swift
static func user(_ definition: DiscordApplicationCommandDefinition, acknowledgment: DiscordCommandAcknowledgment = .manual, handler: @escaping DiscordInteractionHandlers.User) -> DiscordCommandRoute
```

Supplies a handler for a user context menu definition.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandroute/user%28_%3Aacknowledgment%3Ahandler%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L60)
