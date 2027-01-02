# DiscordInteractionResolvedData

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/)

## DiscordInteractionResolvedData

```swift
struct DiscordInteractionResolvedData
```

Resources Discord included with a command. Nil maps were omitted; missing entries stay unresolved.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L248)

## DiscordInteractionResolvedData.attachments

```swift
let attachments: [AttachmentID : DiscordInteractionAttachment]?
```

Attachments by ID, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/attachments/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L260)

## DiscordInteractionResolvedData.channels

```swift
let channels: [ChannelID : DiscordInteractionChannel]?
```

Partial channels by ID, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/channels/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L254)

## DiscordInteractionResolvedData.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes resource maps with decimal snowflake keys.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L282)

## DiscordInteractionResolvedData.members

```swift
let members: [UserID : DiscordInteractionMember]?
```

Partial guild members by user ID, when supplied. Look up their users in ``users``.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/members/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L252)

## DiscordInteractionResolvedData.Mentionable

```swift
enum Mentionable
```

A mentionable ID that Discord resolved as a user or role.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/mentionable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L263)

## DiscordInteractionResolvedData.mentionable(_:)

```swift
func mentionable(_ id: MentionableID) -> Mentionable?
```

Looks up a mentionable without a network request. Nil means there is no unambiguous match.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/mentionable%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L271)

## DiscordInteractionResolvedData.Mentionable.role(_:)

```swift
case role(DiscordInteractionRole)
```

The resolved role.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/mentionable/role%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L267)

## DiscordInteractionResolvedData.Mentionable.user(_:)

```swift
case user(DiscordUser)
```

The resolved user.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/mentionable/user%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L265)

## DiscordInteractionResolvedData.messages

```swift
let messages: [MessageID : DiscordInteractionMessage]?
```

Partial messages by ID, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/messages/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L258)

## DiscordInteractionResolvedData.roles

```swift
let roles: [RoleID : DiscordInteractionRole]?
```

Roles by ID, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/roles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L256)

## DiscordInteractionResolvedData.users

```swift
let users: [UserID : DiscordUser]?
```

Users by ID, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresolveddata/users/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L250)
