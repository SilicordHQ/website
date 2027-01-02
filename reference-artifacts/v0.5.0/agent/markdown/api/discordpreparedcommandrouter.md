# DiscordPreparedCommandRouter

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordpreparedcommandrouter/)

## DiscordPreparedCommandRouter

```swift
struct DiscordPreparedCommandRouter
```

An immutable snapshot of command handlers bound to Discord's registered IDs.

[DocC](/reference/v0.5.0/documentation/silicord/discordpreparedcommandrouter/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L223)

## DiscordPreparedCommandRouter.applicationID

```swift
let applicationID: ApplicationID
```

The application whose command IDs this router accepts.

[DocC](/reference/v0.5.0/documentation/silicord/discordpreparedcommandrouter/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L225)

## DiscordPreparedCommandRouter.registrations

```swift
let registrations: [DiscordCommandRegistration]
```

The registered identities in this snapshot.

[DocC](/reference/v0.5.0/documentation/silicord/discordpreparedcommandrouter/registrations/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L227)
