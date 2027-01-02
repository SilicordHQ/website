# DiscordForumTagEdit

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordforumtagedit/)

## DiscordForumTagEdit

```swift
struct DiscordForumTagEdit
```

A tag to add or update in a replacement `available_tags` list.

[DocC](/reference/v0.5.0/documentation/silicord/discordforumtagedit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L182)

## DiscordForumTagEdit.emoji

```swift
var emoji: DiscordGuildField<DiscordDefaultReaction>
```

Null clears the tag emoji. A replacement clears the other emoji field.

[DocC](/reference/v0.5.0/documentation/silicord/discordforumtagedit/emoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L188)

## DiscordForumTagEdit.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordforumtagedit/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L219)

## DiscordForumTagEdit.id

```swift
var id: ForumTagID?
```

Omit for a new tag. Keep the existing ID to update that tag on edit.

[DocC](/reference/v0.5.0/documentation/silicord/discordforumtagedit/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L184)

## DiscordForumTagEdit.init(_:)

```swift
init(_ tag: DiscordForumTag)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordforumtagedit/init%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L200)

## DiscordForumTagEdit.init(id:name:moderated:emoji:)

```swift
init(id: ForumTagID? = nil, name: String, moderated: DiscordGuildField<Bool> = .omitted, emoji: DiscordGuildField<DiscordDefaultReaction> = .omitted)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordforumtagedit/init%28id%3Aname%3Amoderated%3Aemoji%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L190)

## DiscordForumTagEdit.moderated

```swift
var moderated: DiscordGuildField<Bool>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordforumtagedit/moderated/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L186)

## DiscordForumTagEdit.name

```swift
var name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordforumtagedit/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L185)
