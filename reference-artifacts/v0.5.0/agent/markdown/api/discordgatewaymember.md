# DiscordGatewayMember

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/)

## DiscordGatewayMember

```swift
struct DiscordGatewayMember
```

A partial guild member profile, as supplied in Gateway and interaction payloads.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L40)

## DiscordGatewayMember.avatar

```swift
let avatar: String?
```

The guild avatar hash, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/avatar/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L46)

## DiscordGatewayMember.banner

```swift
let banner: String?
```

The guild banner hash, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/banner/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L48)

## DiscordGatewayMember.communicationDisabledUntil

```swift
let communicationDisabledUntil: Date?
```

When the member's timeout expires, if set.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/communicationdisableduntil/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L68)

## DiscordGatewayMember.flags

```swift
let flags: UInt64?
```

The member's flag bits, including unknown bits, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L60)

## DiscordGatewayMember.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes supplied member properties without assuming that partial context is complete.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L82)

## DiscordGatewayMember.isDeafened

```swift
let isDeafened: Bool?
```

Whether the member is server deafened, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/isdeafened/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L56)

## DiscordGatewayMember.isMuted

```swift
let isMuted: Bool?
```

Whether the member is server muted, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/ismuted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L58)

## DiscordGatewayMember.isPending

```swift
let isPending: Bool?
```

Whether member screening is pending, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/ispending/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L66)

## DiscordGatewayMember.joinedAt

```swift
let joinedAt: Date?
```

When the member joined the guild, if available.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/joinedat/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L52)

## DiscordGatewayMember.memberFlags

```swift
var memberFlags: DiscordGuildMemberFlags? { get }
```

The typed flags, without defaulting an omitted field to an empty set.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/memberflags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L62)

## DiscordGatewayMember.nickname

```swift
let nickname: String?
```

The guild nickname, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/nickname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L44)

## DiscordGatewayMember.premiumSince

```swift
let premiumSince: Date?
```

When the member began boosting the guild, if applicable.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/premiumsince/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L54)

## DiscordGatewayMember.roles

```swift
let roles: [RoleID]?
```

The member's role IDs, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/roles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L50)

## DiscordGatewayMember.user

```swift
let user: DiscordUser?
```

The member's user, when supplied. Message author context omits it.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaymember/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayReactionEvents.swift#L42)
