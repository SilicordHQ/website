# DiscordInteractionResolvedData

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/)

## DiscordInteractionResolvedData

```swift
struct DiscordInteractionResolvedData
```

Resources Discord included with a command. Nil maps were omitted; missing entries stay unresolved.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L234)

## DiscordInteractionResolvedData.attachments

```swift
let attachments: [AttachmentID : DiscordInteractionAttachment]?
```

Attachments by ID, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/attachments/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L246)

## DiscordInteractionResolvedData.channels

```swift
let channels: [ChannelID : DiscordInteractionChannel]?
```

Partial channels by ID, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/channels/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L240)

## DiscordInteractionResolvedData.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes resource maps with decimal snowflake keys.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L268)

## DiscordInteractionResolvedData.members

```swift
let members: [UserID : DiscordInteractionMember]?
```

Partial guild members by user ID, when supplied. Look up their users in ``users``.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/members/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L238)

## DiscordInteractionResolvedData.Mentionable

```swift
enum Mentionable
```

A mentionable ID that Discord resolved as a user or role.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/mentionable/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L249)

## DiscordInteractionResolvedData.mentionable(_:)

```swift
func mentionable(_ id: MentionableID) -> Mentionable?
```

Looks up a mentionable without a network request. Nil means there is no unambiguous match.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/mentionable%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L257)

## DiscordInteractionResolvedData.Mentionable.role(_:)

```swift
case role(DiscordInteractionRole)
```

The resolved role.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/mentionable/role%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L253)

## DiscordInteractionResolvedData.Mentionable.user(_:)

```swift
case user(DiscordUser)
```

The resolved user.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/mentionable/user%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L251)

## DiscordInteractionResolvedData.messages

```swift
let messages: [MessageID : DiscordInteractionMessage]?
```

Partial messages by ID, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/messages/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L244)

## DiscordInteractionResolvedData.roles

```swift
let roles: [RoleID : DiscordInteractionRole]?
```

Roles by ID, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/roles/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L242)

## DiscordInteractionResolvedData.users

```swift
let users: [UserID : DiscordUser]?
```

Users by ID, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionresolveddata/users/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L236)
