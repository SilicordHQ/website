# DiscordGatewayGuildMemberUpdate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/)

## DiscordGatewayGuildMemberUpdate

```swift
struct DiscordGatewayGuildMemberUpdate
```

A GUILD_MEMBER_UPDATE dispatch. Optional profile data is not a REST snapshot.

Nullable fields distinguish omitted data from null. An omitted field does not
report a change, and a supplied value is not necessarily different from before.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L21)

## DiscordGatewayGuildMemberUpdate.avatar

```swift
let avatar: DiscordGatewayField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/avatar/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L27)

## DiscordGatewayGuildMemberUpdate.avatarDecorationData

```swift
let avatarDecorationData: DiscordGatewayField<DiscordGatewayObject>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/avatardecorationdata/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L36)

## DiscordGatewayGuildMemberUpdate.banner

```swift
let banner: DiscordGatewayField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/banner/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L28)

## DiscordGatewayGuildMemberUpdate.collectibles

```swift
let collectibles: DiscordGatewayField<DiscordGatewayObject>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/collectibles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L37)

## DiscordGatewayGuildMemberUpdate.communicationDisabledUntil

```swift
let communicationDisabledUntil: DiscordGatewayField<Date>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/communicationdisableduntil/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L35)

## DiscordGatewayGuildMemberUpdate.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L22)

## DiscordGatewayGuildMemberUpdate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L53)

## DiscordGatewayGuildMemberUpdate.isDeafened

```swift
let isDeafened: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/isdeafened/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L31)

## DiscordGatewayGuildMemberUpdate.isMuted

```swift
let isMuted: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/ismuted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L32)

## DiscordGatewayGuildMemberUpdate.isPending

```swift
let isPending: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/ispending/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L33)

## DiscordGatewayGuildMemberUpdate.joinedAt

```swift
let joinedAt: DiscordGatewayField<Date>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/joinedat/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L29)

## DiscordGatewayGuildMemberUpdate.memberFlags

```swift
let memberFlags: DiscordGuildMemberFlags?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/memberflags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L34)

## DiscordGatewayGuildMemberUpdate.nickname

```swift
let nickname: DiscordGatewayField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/nickname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L26)

## DiscordGatewayGuildMemberUpdate.premiumSince

```swift
let premiumSince: DiscordGatewayField<Date>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/premiumsince/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L30)

## DiscordGatewayGuildMemberUpdate.roles

```swift
let roles: [RoleID]
```

The supplied role IDs. An empty list is distinct from missing profile fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/roles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L25)

## DiscordGatewayGuildMemberUpdate.user

```swift
let user: DiscordUser
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguildmemberupdate/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildMemberEvents.swift#L23)
