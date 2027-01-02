# DiscordEmojiRequestError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordemojirequesterror/)

## DiscordEmojiRequestError

```swift
enum DiscordEmojiRequestError
```

Local validation failures for emoji and reaction requests.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojirequesterror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L132)

## DiscordEmojiRequestError.invalidImageSize

```swift
case invalidImageSize
```

Emoji image files must contain 1 to 262,144 bytes.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojirequesterror/invalidimagesize/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L140)

## DiscordEmojiRequestError.invalidName

```swift
case invalidName
```

Emoji names need at least two ASCII letters, digits, or underscores.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojirequesterror/invalidname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L138)

## DiscordEmojiRequestError.invalidReactionEmoji

```swift
case invalidReactionEmoji
```

Supply raw Unicode or a custom emoji name and ID, not an escaped path or markup.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojirequesterror/invalidreactionemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L134)

## DiscordEmojiRequestError.invalidReactionLimit

```swift
case invalidReactionLimit
```

The reacting users limit must be in 1...100.

[DocC](/reference/v0.5.0/documentation/silicord/discordemojirequesterror/invalidreactionlimit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L136)
