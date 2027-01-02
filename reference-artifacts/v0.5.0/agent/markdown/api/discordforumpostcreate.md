# DiscordForumPostCreate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordforumpostcreate/)

## DiscordForumPostCreate

```swift
struct DiscordForumPostCreate
```

A forum or media post and its plain-text initial message.

[DocC](/reference/v0.5.0/documentation/silicord/discordforumpostcreate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L54)

## DiscordForumPostCreate.allowedMentions

```swift
var allowedMentions: Set<DiscordMentionType>
```

Mention categories Discord may parse. An empty set disables all parsing.

[DocC](/reference/v0.5.0/documentation/silicord/discordforumpostcreate/allowedmentions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L59)

## DiscordForumPostCreate.appliedTags

```swift
var appliedTags: [ForumTagID]?
```

Up to five tags from the parent channel. Discord checks tag eligibility.

[DocC](/reference/v0.5.0/documentation/silicord/discordforumpostcreate/appliedtags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L61)

## DiscordForumPostCreate.content

```swift
var content: String
```

Nonempty text of at most 2,000 Unicode scalars.

[DocC](/reference/v0.5.0/documentation/silicord/discordforumpostcreate/content/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L57)

## DiscordForumPostCreate.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordforumpostcreate/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L73)

## DiscordForumPostCreate.init(thread:content:allowedMentions:appliedTags:)

```swift
init(thread: DiscordThreadCreate, content: String, allowedMentions: Set<DiscordMentionType> = [], appliedTags: [ForumTagID]? = nil)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordforumpostcreate/init%28thread%3Acontent%3Aallowedmentions%3Aappliedtags%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L63)

## DiscordForumPostCreate.thread

```swift
var thread: DiscordThreadCreate
```

[DocC](/reference/v0.5.0/documentation/silicord/discordforumpostcreate/thread/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L55)
