# DiscordGatewayThreadCreate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadcreate/)

## DiscordGatewayThreadCreate

```swift
struct DiscordGatewayThreadCreate
```

A THREAD_CREATE dispatch, also sent when the bot is added to an existing thread.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadcreate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L2)

## DiscordGatewayThreadCreate.channel

```swift
let channel: DiscordChannel
```

The channel, including the bot's thread membership if supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadcreate/channel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L4)

## DiscordGatewayThreadCreate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadcreate/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L10)

## DiscordGatewayThreadCreate.newlyCreated

```swift
let newlyCreated: Bool?
```

Discord supplies this flag for a newly created thread. Nil means it was omitted.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadcreate/newlycreated/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L6)
