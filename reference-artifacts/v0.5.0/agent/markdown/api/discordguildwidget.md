# DiscordGuildWidget

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/)

## DiscordGuildWidget

```swift
struct DiscordGuildWidget
```

The public view of a guild's enabled widget.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L14)

## DiscordGuildWidget.Channel

```swift
struct Channel
```

A voice or stage channel visible in the widget, not a complete channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/channel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L16)

## DiscordGuildWidget.Channel.id

```swift
let id: ChannelID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/channel/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L17)

## DiscordGuildWidget.Channel.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/channel/init%28from%3A%29/)

## DiscordGuildWidget.Channel.name

```swift
let name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/channel/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L18)

## DiscordGuildWidget.Channel.position

```swift
let position: Int
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/channel/position/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L19)

## DiscordGuildWidget.channels

```swift
let channels: [Channel]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/channels/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L42)

## DiscordGuildWidget.id

```swift
let id: GuildID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L39)

## DiscordGuildWidget.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/init%28from%3A%29/)

## DiscordGuildWidget.instantInvite

```swift
let instantInvite: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/instantinvite/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L41)

## DiscordGuildWidget.Member

```swift
struct Member
```

An anonymized presence entry, not a guild member or Discord user object.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/member/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L23)

## DiscordGuildWidget.Member.avatar

```swift
let avatar: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/member/avatar/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L28)

## DiscordGuildWidget.Member.avatarURL

```swift
let avatarURL: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/member/avatarurl/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L31)

## DiscordGuildWidget.Member.discriminator

```swift
let discriminator: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/member/discriminator/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L27)

## DiscordGuildWidget.Member.id

```swift
let id: String
```

A widget-local identifier. Do not use it as a user Snowflake.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/member/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L25)

## DiscordGuildWidget.Member.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/member/init%28from%3A%29/)

## DiscordGuildWidget.Member.status

```swift
let status: String
```

Discord's presence status string, including unrecognized values.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/member/status/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L30)

## DiscordGuildWidget.Member.username

```swift
let username: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/member/username/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L26)

## DiscordGuildWidget.members

```swift
let members: [Member]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/members/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L43)

## DiscordGuildWidget.name

```swift
let name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L40)

## DiscordGuildWidget.presenceCount

```swift
let presenceCount: Int
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildwidget/presencecount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L44)
