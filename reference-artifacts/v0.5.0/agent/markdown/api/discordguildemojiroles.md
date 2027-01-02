# DiscordGuildEmojiRoles

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildemojiroles/)

## DiscordGuildEmojiRoles

```swift
enum DiscordGuildEmojiRoles
```

A change to the roles allowed to use a guild emoji.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildemojiroles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L124)

## DiscordGuildEmojiRoles.null

```swift
case null
```

Send an explicit JSON null for the role restriction.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildemojiroles/null/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L126)

## DiscordGuildEmojiRoles.replace(_:)

```swift
case replace([RoleID])
```

Send the complete role list. An empty list removes all restrictions.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildemojiroles/replace%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L128)
