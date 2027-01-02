# DiscordUser

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discorduser/)

## DiscordUser

```swift
struct DiscordUser
```

The core identity fields of a Discord user.

[DocC](/reference/v0.5.0/documentation/silicord/discorduser/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L4)

## DiscordUser.avatar

```swift
let avatar: String?
```

The user's avatar hash, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discorduser/avatar/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L14)

## DiscordUser.discriminator

```swift
let discriminator: String
```

The user's Discord discriminator.

[DocC](/reference/v0.5.0/documentation/silicord/discorduser/discriminator/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L10)

## DiscordUser.globalName

```swift
let globalName: String?
```

The user's display name, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discorduser/globalname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L12)

## DiscordUser.id

```swift
let id: UserID
```

The user's identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discorduser/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L6)

## DiscordUser.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes the user object, requiring keys for documented nullable fields.

[DocC](/reference/v0.5.0/documentation/silicord/discorduser/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L25)

## DiscordUser.isBot

```swift
let isBot: Bool?
```

Whether the account is a bot, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discorduser/isbot/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L16)

## DiscordUser.username

```swift
let username: String
```

The user's account name.

[DocC](/reference/v0.5.0/documentation/silicord/discorduser/username/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordResources.swift#L8)
