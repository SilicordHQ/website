# DiscordStandaloneThreadKind

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordstandalonethreadkind/)

## DiscordStandaloneThreadKind

```swift
enum DiscordStandaloneThreadKind
```

The type to create when a thread has no source message.

[DocC](/reference/v0.5.0/documentation/silicord/discordstandalonethreadkind/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L29)

## DiscordStandaloneThreadKind.announcementThread

```swift
case announcementThread
```

A thread in a guild announcement channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordstandalonethreadkind/announcementthread/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L33)

## DiscordStandaloneThreadKind.privateThread(invitable:)

```swift
case privateThread(invitable: Bool? = nil)
```

A private thread in a guild text channel.

Set `invitable` to control whether non-moderators can invite other
non-moderators. Nil leaves the decision to Discord's default.

[DocC](/reference/v0.5.0/documentation/silicord/discordstandalonethreadkind/privatethread%28invitable%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L38)

## DiscordStandaloneThreadKind.publicThread

```swift
case publicThread
```

A public thread in a guild text channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordstandalonethreadkind/publicthread/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L31)
