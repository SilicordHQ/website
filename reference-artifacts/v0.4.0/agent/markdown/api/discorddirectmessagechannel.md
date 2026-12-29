# DiscordDirectMessageChannel

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/)

## DiscordDirectMessageChannel

```swift
struct DiscordDirectMessageChannel
```

Data reported for a one-to-one or group direct-message channel.

[DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordPrivateChannels.swift#L4)

## DiscordDirectMessageChannel.applicationID

```swift
let applicationID: ApplicationID?
```

The application that created the group, when reported.

[DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/applicationid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordPrivateChannels.swift#L13)

## DiscordDirectMessageChannel.icon

```swift
let icon: String?
```

The group icon hash, when set.

[DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/icon/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordPrivateChannels.swift#L9)

## DiscordDirectMessageChannel.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordPrivateChannels.swift#L28)

## DiscordDirectMessageChannel.isManaged

```swift
let isManaged: Bool?
```

Whether the group is managed by an application, when reported.

[DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/ismanaged/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordPrivateChannels.swift#L15)

## DiscordDirectMessageChannel.lastMessageID

```swift
let lastMessageID: MessageID?
```

[DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/lastmessageid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordPrivateChannels.swift#L6)

## DiscordDirectMessageChannel.lastPinTimestamp

```swift
var lastPinTimestamp: Date? { get }
```

[DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/lastpintimestamp/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordPrivateChannels.swift#L7)

## DiscordDirectMessageChannel.ownerID

```swift
let ownerID: UserID?
```

The group owner, when reported.

[DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/ownerid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordPrivateChannels.swift#L11)

## DiscordDirectMessageChannel.recipients

```swift
let recipients: [DiscordUser]?
```

[DocC](/reference/v0.4.0/documentation/silicord/discorddirectmessagechannel/recipients/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordPrivateChannels.swift#L5)
