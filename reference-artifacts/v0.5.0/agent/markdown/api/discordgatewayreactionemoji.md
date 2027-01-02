# DiscordGatewayReactionEmoji

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionemoji/)

## DiscordGatewayReactionEmoji

```swift
struct DiscordGatewayReactionEmoji
```

Emoji information supplied with reactions, not a complete guild emoji resource.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L4)

## DiscordGatewayReactionEmoji.id

```swift
let id: EmojiID?
```

The custom emoji ID. Unicode emoji have no ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionemoji/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L6)

## DiscordGatewayReactionEmoji.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes a partial emoji, requiring a custom ID or a name.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionemoji/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L26)

## DiscordGatewayReactionEmoji.isAnimated

```swift
let isAnimated: Bool?
```

Whether the emoji is animated, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionemoji/isanimated/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L11)

## DiscordGatewayReactionEmoji.name

```swift
let name: String?
```

The Unicode sequence or custom name. Discord can omit a custom emoji's name
or send null if its data is unavailable.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionemoji/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L9)

## DiscordGatewayReactionEmoji.reactionEmoji

```swift
var reactionEmoji: DiscordReactionEmoji? { get }
```

The corresponding REST route input, or nil if the custom name is unavailable.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionemoji/reactionemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L14)
