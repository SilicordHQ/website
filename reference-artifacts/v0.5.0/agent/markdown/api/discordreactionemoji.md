# DiscordReactionEmoji

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordreactionemoji/)

## DiscordReactionEmoji

```swift
enum DiscordReactionEmoji
```

An emoji to use in a message reaction route.

[DocC](/reference/v0.5.0/documentation/silicord/discordreactionemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L4)

## DiscordReactionEmoji.custom(name:id:)

```swift
case custom(name: String, id: EmojiID)
```

The custom emoji's name and Snowflake, without message markup.

[DocC](/reference/v0.5.0/documentation/silicord/discordreactionemoji/custom%28name%3Aid%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L8)

## DiscordReactionEmoji.unicode(_:)

```swift
case unicode(String)
```

The original Unicode sequence. Do not percent-encode it first.

[DocC](/reference/v0.5.0/documentation/silicord/discordreactionemoji/unicode%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L6)
