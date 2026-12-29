# DiscordGuildEmojiRoles

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordguildemojiroles/)

## DiscordGuildEmojiRoles

```swift
enum DiscordGuildEmojiRoles
```

A change to the roles allowed to use a guild emoji.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildemojiroles/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordEmoji.swift#L124)

## DiscordGuildEmojiRoles.null

```swift
case null
```

Send an explicit JSON null for the role restriction.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildemojiroles/null/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordEmoji.swift#L126)

## DiscordGuildEmojiRoles.replace(_:)

```swift
case replace([RoleID])
```

Send the complete role list. An empty list removes all restrictions.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildemojiroles/replace%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordEmoji.swift#L128)
