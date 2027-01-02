# DiscordGatewayReady

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayready/)

## DiscordGatewayReady

```swift
struct DiscordGatewayReady
```

The public portion of a READY dispatch. Session credentials are not part of this type.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayready/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L113)

## DiscordGatewayReady.applicationID

```swift
let applicationID: ApplicationID
```

The authenticated application's identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayready/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L121)

## DiscordGatewayReady.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayready/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L127)

## DiscordGatewayReady.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayready/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L124)

## DiscordGatewayReady.guildIDs

```swift
let guildIDs: [GuildID]
```

The guilds the bot is in. READY lists them before their state is delivered.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayready/guildids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L119)

## DiscordGatewayReady.user

```swift
let user: DiscordUser
```

The authenticated account.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayready/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L117)

## DiscordGatewayReady.version

```swift
let version: Int
```

The Gateway API version reported by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayready/version/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L115)
