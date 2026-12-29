# DiscordMentionType

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordmentiontype/)

## DiscordMentionType

```swift
enum DiscordMentionType
```

Which categories of mentions Discord may parse in a message.

[DocC](/reference/v0.4.0/documentation/silicord/discordmentiontype/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L4)

## DiscordMentionType.everyone

```swift
case everyone
```

Allow `@everyone` and `@here` mentions.

[DocC](/reference/v0.4.0/documentation/silicord/discordmentiontype/everyone/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L10)

## DiscordMentionType.init(rawValue:)

```swift
init?(rawValue: String)
```

[DocC](/reference/v0.4.0/documentation/silicord/discordmentiontype/init%28rawvalue%3A%29/)

## DiscordMentionType.roles

```swift
case roles
```

Allow role mentions.

[DocC](/reference/v0.4.0/documentation/silicord/discordmentiontype/roles/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L8)

## DiscordMentionType.users

```swift
case users
```

Allow user mentions.

[DocC](/reference/v0.4.0/documentation/silicord/discordmentiontype/users/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L6)
