# DiscordGatewayReactionSummary

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/)

## DiscordGatewayReactionSummary

```swift
struct DiscordGatewayReactionSummary
```

A message's aggregate reaction information, when included in a message update.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L104)

## DiscordGatewayReactionSummary.burstColors

```swift
let burstColors: [String]
```

Colors used for the burst animation.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/burstcolors/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L124)

## DiscordGatewayReactionSummary.count

```swift
let count: Int
```

The combined normal and burst count.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/count/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L114)

## DiscordGatewayReactionSummary.countDetails

```swift
let countDetails: CountDetails
```

The normal and burst counts separately.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/countdetails-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L116)

## DiscordGatewayReactionSummary.CountDetails

```swift
struct CountDetails
```

The breakdown of reaction counts.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/countdetails-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L106)

## DiscordGatewayReactionSummary.CountDetails.burst

```swift
let burst: Int
```

The burst reaction count.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/countdetails-swift.struct/burst/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L110)

## DiscordGatewayReactionSummary.CountDetails.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/countdetails-swift.struct/init%28from%3A%29/)

## DiscordGatewayReactionSummary.CountDetails.normal

```swift
let normal: Int
```

The normal reaction count.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/countdetails-swift.struct/normal/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L108)

## DiscordGatewayReactionSummary.emoji

```swift
let emoji: DiscordGatewayReactionEmoji
```

The emoji associated with the counts.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/emoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L122)

## DiscordGatewayReactionSummary.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/init%28from%3A%29/)

## DiscordGatewayReactionSummary.me

```swift
let me: Bool
```

Whether the connected user reacted normally.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/me/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L118)

## DiscordGatewayReactionSummary.meBurst

```swift
let meBurst: Bool
```

Whether the connected user added a burst reaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayreactionsummary/meburst/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L120)
