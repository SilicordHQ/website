# DiscordChannelOverwriteTarget

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordchanneloverwritetarget/)

## DiscordChannelOverwriteTarget

```swift
enum DiscordChannelOverwriteTarget
```

The role or member whose permissions are overridden in a channel.

[DocC](/reference/v0.4.0/documentation/silicord/discordchanneloverwritetarget/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L2)

## DiscordChannelOverwriteTarget.member(_:)

```swift
case member(UserID)
```

[DocC](/reference/v0.4.0/documentation/silicord/discordchanneloverwritetarget/member%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L4)

## DiscordChannelOverwriteTarget.rawID

```swift
var rawID: UInt64 { get }
```

The unsigned value of the target snowflake.

[DocC](/reference/v0.4.0/documentation/silicord/discordchanneloverwritetarget/rawid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L18)

## DiscordChannelOverwriteTarget.role(_:)

```swift
case role(RoleID)
```

[DocC](/reference/v0.4.0/documentation/silicord/discordchanneloverwritetarget/role%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L3)

## DiscordChannelOverwriteTarget.type

```swift
var type: Int { get }
```

Discord's numeric overwrite type.

[DocC](/reference/v0.4.0/documentation/silicord/discordchanneloverwritetarget/type/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L9)

## DiscordChannelOverwriteTarget.unknown(type:id:)

```swift
case unknown(type: Int, id: UInt64)
```

A future overwrite type and its original snowflake value.

[DocC](/reference/v0.4.0/documentation/silicord/discordchanneloverwritetarget/unknown%28type%3Aid%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L6)
