# DiscordChannelForumSettings

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordchannelforumsettings/)

## DiscordChannelForumSettings

```swift
struct DiscordChannelForumSettings
```

Settings reported for a forum or media channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelforumsettings/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L197)

## DiscordChannelForumSettings.availableTags

```swift
let availableTags: [DiscordForumTag]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelforumsettings/availabletags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L198)

## DiscordChannelForumSettings.defaultForumLayout

```swift
let defaultForumLayout: Int?
```

Discord's numeric default layout, reported for forums.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelforumsettings/defaultforumlayout/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L203)

## DiscordChannelForumSettings.defaultReactionEmoji

```swift
let defaultReactionEmoji: DiscordDefaultReaction?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelforumsettings/defaultreactionemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L199)

## DiscordChannelForumSettings.defaultSortOrder

```swift
let defaultSortOrder: Int?
```

Discord's numeric default sort order, or nil when not set or not reported.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelforumsettings/defaultsortorder/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L201)

## DiscordChannelForumSettings.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelforumsettings/init%28from%3A%29/)
