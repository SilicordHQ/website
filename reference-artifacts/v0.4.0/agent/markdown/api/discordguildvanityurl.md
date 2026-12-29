# DiscordGuildVanityURL

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordguildvanityurl/)

## DiscordGuildVanityURL

```swift
struct DiscordGuildVanityURL
```

The guild's vanity invite code and use count, not a complete invite.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildvanityurl/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMetadata.swift#L59)

## DiscordGuildVanityURL.code

```swift
let code: String?
```

Nil when no vanity code is set.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildvanityurl/code/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMetadata.swift#L61)

## DiscordGuildVanityURL.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordguildvanityurl/init%28from%3A%29/)

## DiscordGuildVanityURL.uses

```swift
let uses: Int
```

[DocC](/reference/v0.4.0/documentation/silicord/discordguildvanityurl/uses/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMetadata.swift#L62)
