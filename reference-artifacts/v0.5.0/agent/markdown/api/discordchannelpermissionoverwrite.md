# DiscordChannelPermissionOverwrite

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordchannelpermissionoverwrite/)

## DiscordChannelPermissionOverwrite

```swift
struct DiscordChannelPermissionOverwrite
```

An explicit permission overwrite returned by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelpermissionoverwrite/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L36)

## DiscordChannelPermissionOverwrite.allow

```swift
let allow: DiscordPermissionBits
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelpermissionoverwrite/allow/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L38)

## DiscordChannelPermissionOverwrite.deny

```swift
let deny: DiscordPermissionBits
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelpermissionoverwrite/deny/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L39)

## DiscordChannelPermissionOverwrite.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelpermissionoverwrite/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L43)

## DiscordChannelPermissionOverwrite.target

```swift
let target: DiscordChannelOverwriteTarget
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelpermissionoverwrite/target/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L37)
