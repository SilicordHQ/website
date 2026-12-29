# DiscordGatewayGuildEmojisUpdate

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildemojisupdate/)

## DiscordGatewayGuildEmojisUpdate

```swift
struct DiscordGatewayGuildEmojisUpdate
```

A GUILD_EMOJIS_UPDATE dispatch.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildemojisupdate/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L251)

## DiscordGatewayGuildEmojisUpdate.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided fields.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildemojisupdate/custommirror/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L265)

## DiscordGatewayGuildEmojisUpdate.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided fields.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildemojisupdate/debugdescription/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L263)

## DiscordGatewayGuildEmojisUpdate.emojis

```swift
let emojis: [DiscordCustomEmoji]
```

The guild's updated custom emoji list, which may be empty.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildemojisupdate/emojis/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L255)

## DiscordGatewayGuildEmojisUpdate.guildID

```swift
let guildID: GuildID
```

The guild whose custom emojis changed.

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildemojisupdate/guildid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L253)

## DiscordGatewayGuildEmojisUpdate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordgatewayguildemojisupdate/init%28from%3A%29/)
