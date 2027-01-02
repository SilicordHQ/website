# DiscordGuildRequestError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildrequesterror/)

## DiscordGuildRequestError

```swift
enum DiscordGuildRequestError
```

Local validation failures for guild requests.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrequesterror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L146)

## DiscordGuildRequestError.emptyImage

```swift
case emptyImage
```

An image upload cannot be empty.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrequesterror/emptyimage/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L158)

## DiscordGuildRequestError.invalidAFKTimeout

```swift
case invalidAFKTimeout
```

The timeout must be one of Discord's supported values.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrequesterror/invalidafktimeout/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L156)

## DiscordGuildRequestError.invalidDescription

```swift
case invalidDescription
```

A guild description must have at most 300 characters.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrequesterror/invaliddescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L154)

## DiscordGuildRequestError.invalidLimit

```swift
case invalidLimit
```

A guild page limit must be in 1...200.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrequesterror/invalidlimit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L148)

## DiscordGuildRequestError.invalidName

```swift
case invalidName
```

A guild name must have 2...100 characters excluding surrounding whitespace.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrequesterror/invalidname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L152)

## DiscordGuildRequestError.invalidShard

```swift
case invalidShard
```

A large-bot listing shard cannot be negative.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrequesterror/invalidshard/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L150)

## DiscordGuildRequestError.invalidSplashFormat

```swift
case invalidSplashFormat
```

Guild splashes accept PNG or JPEG, not GIF.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrequesterror/invalidsplashformat/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L160)
