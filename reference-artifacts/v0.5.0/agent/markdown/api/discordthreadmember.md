# DiscordThreadMember

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordthreadmember/)

## DiscordThreadMember

```swift
struct DiscordThreadMember
```

A thread membership from a channel, thread listing, member endpoint, or Gateway dispatch.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmember/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L112)

## DiscordThreadMember.flags

```swift
let flags: UInt64
```

Membership flags, including bits Silicord does not recognize.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmember/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L119)

## DiscordThreadMember.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmember/init%28from%3A%29/)

## DiscordThreadMember.joinTimestamp

```swift
var joinTimestamp: Date { get }
```

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmember/jointimestamp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L117)

## DiscordThreadMember.member

```swift
let member: DiscordPartialGuildMember?
```

The guild profile, when expanded or supplied by the Gateway. Fields can be partial.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmember/member/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L121)

## DiscordThreadMember.threadID

```swift
let threadID: ChannelID?
```

The thread ID, omitted in some embedded memberships.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmember/threadid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L114)

## DiscordThreadMember.userID

```swift
let userID: UserID?
```

The user ID, omitted in some embedded memberships.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadmember/userid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordPrivateChannels.swift#L116)
