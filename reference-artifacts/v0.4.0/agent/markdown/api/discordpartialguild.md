# DiscordPartialGuild

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/)

## DiscordPartialGuild

```swift
struct DiscordPartialGuild
```

A current-user guild list entry with information relative to the bot.

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L86)

## DiscordPartialGuild.approximateMemberCount

```swift
let approximateMemberCount: Int?
```

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/approximatemembercount/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L96)

## DiscordPartialGuild.approximatePresenceCount

```swift
let approximatePresenceCount: Int?
```

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/approximatepresencecount/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L97)

## DiscordPartialGuild.banner

```swift
let banner: String?
```

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/banner/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L90)

## DiscordPartialGuild.features

```swift
let features: [DiscordGuildFeature]
```

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/features/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L91)

## DiscordPartialGuild.icon

```swift
let icon: String?
```

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/icon/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L89)

## DiscordPartialGuild.id

```swift
let id: GuildID
```

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/id/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L87)

## DiscordPartialGuild.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/init%28from%3A%29/)

## DiscordPartialGuild.isOwner

```swift
let isOwner: Bool
```

Whether the requesting account owns the guild.

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/isowner/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L93)

## DiscordPartialGuild.name

```swift
let name: String
```

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/name/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L88)

## DiscordPartialGuild.permissions

```swift
let permissions: DiscordPermissionBits
```

The requesting account's guild permissions, excluding overwrites and implicit permissions.

[DocC](/reference/v0.4.0/documentation/silicord/discordpartialguild/permissions/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuild.swift#L95)
