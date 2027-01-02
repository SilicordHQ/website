# DiscordGuildMember

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildmember/)

## DiscordGuildMember

```swift
struct DiscordGuildMember
```

A member with a user and role IDs, as returned by guild member REST endpoints and member add dispatches.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmember/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L5)

## DiscordGuildMember.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmember/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L13)

## DiscordGuildMember.profile

```swift
let profile: DiscordPartialGuildMember
```

The supplied guild profile, including nickname, avatar, and membership state.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmember/profile/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L11)

## DiscordGuildMember.roles

```swift
let roles: [RoleID]
```

The assigned role IDs, excluding the implicit @everyone role.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmember/roles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L9)

## DiscordGuildMember.user

```swift
let user: DiscordUser
```

The account this member represents.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmember/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L7)
