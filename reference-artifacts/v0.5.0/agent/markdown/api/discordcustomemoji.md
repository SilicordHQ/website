# DiscordCustomEmoji

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/)

## DiscordCustomEmoji

```swift
struct DiscordCustomEmoji
```

A custom emoji owned by a guild or application.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L36)

## DiscordCustomEmoji.creator

```swift
let creator: DiscordUser?
```

The creator Discord discloses for this emoji, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/creator/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L44)

## DiscordCustomEmoji.id

```swift
let id: EmojiID
```

The emoji's Snowflake.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L38)

## DiscordCustomEmoji.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes a guild or application emoji, preserving optional metadata.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L67)

## DiscordCustomEmoji.isAnimated

```swift
let isAnimated: Bool?
```

Whether the emoji is animated, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/isanimated/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L50)

## DiscordCustomEmoji.isAvailable

```swift
let isAvailable: Bool?
```

Whether the emoji can be used, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/isavailable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L52)

## DiscordCustomEmoji.isManaged

```swift
let isManaged: Bool?
```

Whether the emoji is managed, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/ismanaged/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L48)

## DiscordCustomEmoji.name

```swift
let name: String
```

The emoji's name.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L40)

## DiscordCustomEmoji.reactionEmoji

```swift
var reactionEmoji: DiscordReactionEmoji { get }
```

The name and ID formatted for use with the reaction endpoints.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/reactionemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L55)

## DiscordCustomEmoji.requiresColons

```swift
let requiresColons: Bool?
```

Whether the emoji must be wrapped in colons, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/requirescolons/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L46)

## DiscordCustomEmoji.roles

```swift
let roles: [RoleID]?
```

The roles allowed to use the emoji, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordcustomemoji/roles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmoji.swift#L42)
