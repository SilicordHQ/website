# DiscordReactionEmoji

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordreactionemoji/)

## DiscordReactionEmoji

```swift
enum DiscordReactionEmoji
```

An emoji to use in a message reaction route.

[DocC](/reference/v0.4.0/documentation/silicord/discordreactionemoji/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordEmoji.swift#L4)

## DiscordReactionEmoji.custom(name:id:)

```swift
case custom(name: String, id: EmojiID)
```

The custom emoji's name and Snowflake, without message markup.

[DocC](/reference/v0.4.0/documentation/silicord/discordreactionemoji/custom%28name%3Aid%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordEmoji.swift#L8)

## DiscordReactionEmoji.unicode(_:)

```swift
case unicode(String)
```

The original Unicode sequence. Do not percent-encode it first.

[DocC](/reference/v0.4.0/documentation/silicord/discordreactionemoji/unicode%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordEmoji.swift#L6)
