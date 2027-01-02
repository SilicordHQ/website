# DiscordGuildRolePositionEdit

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildrolepositionedit/)

## DiscordGuildRolePositionEdit

```swift
struct DiscordGuildRolePositionEdit
```

A position change in a guild role reorder request.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolepositionedit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L102)

## DiscordGuildRolePositionEdit.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolepositionedit/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L114)

## DiscordGuildRolePositionEdit.id

```swift
let id: RoleID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolepositionedit/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L103)

## DiscordGuildRolePositionEdit.init(id:position:)

```swift
init(id: RoleID, position: DiscordGuildField<Int> = .omitted)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolepositionedit/init%28id%3Aposition%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L107)

## DiscordGuildRolePositionEdit.position

```swift
let position: DiscordGuildField<Int>
```

The new sorting position. Discord breaks ties by role ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolepositionedit/position/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L105)
