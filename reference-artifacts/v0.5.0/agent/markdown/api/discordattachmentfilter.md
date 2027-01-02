# DiscordAttachmentFilter

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordattachmentfilter/)

## DiscordAttachmentFilter

```swift
enum DiscordAttachmentFilter
```

A filename filter for an attachment argument. Filters do not inspect file contents.

[DocC](/reference/v0.5.0/documentation/silicord/discordattachmentfilter/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L138)

## DiscordAttachmentFilter.audio

```swift
case audio
```

Discord's audio extension group.

[DocC](/reference/v0.5.0/documentation/silicord/discordattachmentfilter/audio/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L144)

## DiscordAttachmentFilter.fileExtension(_:)

```swift
case fileExtension(String)
```

A nonempty, dot-prefixed filename extension, such as `".pdf"`.

[DocC](/reference/v0.5.0/documentation/silicord/discordattachmentfilter/fileextension%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L146)

## DiscordAttachmentFilter.image

```swift
case image
```

Discord's image extension group.

[DocC](/reference/v0.5.0/documentation/silicord/discordattachmentfilter/image/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L140)

## DiscordAttachmentFilter.video

```swift
case video
```

Discord's video extension group.

[DocC](/reference/v0.5.0/documentation/silicord/discordattachmentfilter/video/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L142)
