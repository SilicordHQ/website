# DiscordMessageFlags

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/)

## DiscordMessageFlags

```swift
struct DiscordMessageFlags
```

Received message flags. Bits not named by Silicord are preserved.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L2)

## DiscordMessageFlags.crossposted

```swift
static let crossposted: DiscordMessageFlags
```

The message has been published to following channels.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/crossposted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L10)

## DiscordMessageFlags.ephemeral

```swift
static let ephemeral: DiscordMessageFlags
```

The message is visible only to the invoking user.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/ephemeral/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L22)

## DiscordMessageFlags.failedToMentionSomeRolesInThread

```swift
static let failedToMentionSomeRolesInThread: DiscordMessageFlags
```

Some mentioned roles could not be added to the thread.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/failedtomentionsomerolesinthread/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L26)

## DiscordMessageFlags.hasSnapshot

```swift
static let hasSnapshot: DiscordMessageFlags
```

The message contains a forwarded snapshot.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/hassnapshot/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L32)

## DiscordMessageFlags.hasThread

```swift
static let hasThread: DiscordMessageFlags
```

The message has an associated thread.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/hasthread/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L20)

## DiscordMessageFlags.init(rawValue:)

```swift
init(rawValue: UInt64)
```

Creates a flag set without discarding unknown bits.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/init%28rawvalue%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L7)

## DiscordMessageFlags.isComponentsV2

```swift
static let isComponentsV2: DiscordMessageFlags
```

The message uses Components V2.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/iscomponentsv2/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L34)

## DiscordMessageFlags.isCrosspost

```swift
static let isCrosspost: DiscordMessageFlags
```

The message originated in another channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/iscrosspost/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L12)

## DiscordMessageFlags.isVoiceMessage

```swift
static let isVoiceMessage: DiscordMessageFlags
```

The message is a voice message.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/isvoicemessage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L30)

## DiscordMessageFlags.loading

```swift
static let loading: DiscordMessageFlags
```

The interaction response is still in its loading state.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/loading/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L24)

## DiscordMessageFlags.rawValue

```swift
let rawValue: UInt64
```

The full flag bitmask.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/rawvalue/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L4)

## DiscordMessageFlags.sourceMessageDeleted

```swift
static let sourceMessageDeleted: DiscordMessageFlags
```

The source message for this crosspost was deleted.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/sourcemessagedeleted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L16)

## DiscordMessageFlags.suppressEmbeds

```swift
static let suppressEmbeds: DiscordMessageFlags
```

Discord suppresses the message's embeds.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/suppressembeds/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L14)

## DiscordMessageFlags.suppressNotifications

```swift
static let suppressNotifications: DiscordMessageFlags
```

The message does not trigger push or desktop notifications.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/suppressnotifications/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L28)

## DiscordMessageFlags.urgent

```swift
static let urgent: DiscordMessageFlags
```

The message came from Discord's urgent message system.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageflags/urgent/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageFlags.swift#L18)
