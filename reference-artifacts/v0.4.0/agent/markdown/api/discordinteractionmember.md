# DiscordInteractionMember

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmember/)

## DiscordInteractionMember

```swift
struct DiscordInteractionMember
```

Guild member information sent with an interaction, not a complete guild member.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmember/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L4)

## DiscordInteractionMember.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes the member profile and interaction-specific permissions.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmember/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L13)

## DiscordInteractionMember.permissions

```swift
let permissions: DiscordPermissionBits?
```

The member's effective permissions at the source location, when supplied.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmember/permissions/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L8)

## DiscordInteractionMember.profile

```swift
let profile: DiscordGatewayMember
```

The supplied member profile. Resolved members omit the embedded user and voice state.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionmember/profile/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L6)
