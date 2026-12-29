# DiscordPreparedCommandRouter

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordpreparedcommandrouter/)

## DiscordPreparedCommandRouter

```swift
struct DiscordPreparedCommandRouter
```

An immutable snapshot of command handlers bound to Discord's registered IDs.

[DocC](/reference/v0.4.0/documentation/silicord/discordpreparedcommandrouter/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordCommandRouter.swift#L223)

## DiscordPreparedCommandRouter.applicationID

```swift
let applicationID: ApplicationID
```

The application whose command IDs this router accepts.

[DocC](/reference/v0.4.0/documentation/silicord/discordpreparedcommandrouter/applicationid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordCommandRouter.swift#L225)

## DiscordPreparedCommandRouter.registrations

```swift
let registrations: [DiscordCommandRegistration]
```

The registered identities in this snapshot.

[DocC](/reference/v0.4.0/documentation/silicord/discordpreparedcommandrouter/registrations/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordCommandRouter.swift#L227)
