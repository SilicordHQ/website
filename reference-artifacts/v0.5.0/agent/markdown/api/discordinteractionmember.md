# DiscordInteractionMember

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmember/)

## DiscordInteractionMember

```swift
struct DiscordInteractionMember
```

Guild member information sent with an interaction, not a complete guild member.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmember/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L4)

## DiscordInteractionMember.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes the member profile and interaction-specific permissions.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmember/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L13)

## DiscordInteractionMember.permissions

```swift
let permissions: DiscordPermissionBits?
```

The member's effective permissions at the source location, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmember/permissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L8)

## DiscordInteractionMember.profile

```swift
let profile: DiscordGatewayMember
```

The supplied member profile. Resolved members omit the embedded user and voice state.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmember/profile/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L6)
