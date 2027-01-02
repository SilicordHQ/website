# DiscordGuildVanityURL

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildvanityurl/)

## DiscordGuildVanityURL

```swift
struct DiscordGuildVanityURL
```

The guild's vanity invite code and use count, not a complete invite.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildvanityurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L59)

## DiscordGuildVanityURL.code

```swift
let code: String?
```

Nil when no vanity code is set.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildvanityurl/code/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L61)

## DiscordGuildVanityURL.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildvanityurl/init%28from%3A%29/)

## DiscordGuildVanityURL.uses

```swift
let uses: Int
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildvanityurl/uses/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L62)
