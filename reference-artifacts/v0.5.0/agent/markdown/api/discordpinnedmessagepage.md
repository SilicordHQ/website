# DiscordPinnedMessagePage

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordpinnedmessagepage/)

## DiscordPinnedMessagePage

```swift
struct DiscordPinnedMessagePage
```

One page of pins returned by Discord's channel pins endpoint.

[DocC](/reference/v0.5.0/documentation/silicord/discordpinnedmessagepage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessagePins.swift#L41)

## DiscordPinnedMessagePage.hasMore

```swift
let hasMore: Bool
```

Whether Discord reports that more pins are available.

[DocC](/reference/v0.5.0/documentation/silicord/discordpinnedmessagepage/hasmore/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessagePins.swift#L45)

## DiscordPinnedMessagePage.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordpinnedmessagepage/init%28from%3A%29/)

## DiscordPinnedMessagePage.items

```swift
let items: [DiscordMessagePin]
```

The pins, in the order returned by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordpinnedmessagepage/items/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessagePins.swift#L43)

## DiscordPinnedMessagePage.nextCursor

```swift
var nextCursor: DiscordPinCursor? { get }
```

The cursor for the next page, if Discord reports more pins and supplied a last item.

[DocC](/reference/v0.5.0/documentation/silicord/discordpinnedmessagepage/nextcursor/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessagePins.swift#L48)
