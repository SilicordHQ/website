# DiscordGatewayThreadDelete

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreaddelete/)

## DiscordGatewayThreadDelete

```swift
struct DiscordGatewayThreadDelete
```

A THREAD_DELETE dispatch, containing only identifiers and the numeric channel type.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreaddelete/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L18)

## DiscordGatewayThreadDelete.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreaddelete/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L20)

## DiscordGatewayThreadDelete.id

```swift
let id: ChannelID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreaddelete/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L19)

## DiscordGatewayThreadDelete.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreaddelete/init%28from%3A%29/)

## DiscordGatewayThreadDelete.kind

```swift
let kind: DiscordChannelType
```

The channel type, including unrecognized values.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreaddelete/kind/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L23)

## DiscordGatewayThreadDelete.parentID

```swift
let parentID: ChannelID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreaddelete/parentid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L21)
