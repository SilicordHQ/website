# DiscordRateLimitScope

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordratelimitscope/)

## DiscordRateLimitScope

```swift
enum DiscordRateLimitScope
```

Discord's scope for an HTTP 429 response.

[DocC](/reference/v0.5.0/documentation/silicord/discordratelimitscope/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L4)

## DiscordRateLimitScope.global

```swift
case global
```

A limit that applies across routes.

[DocC](/reference/v0.5.0/documentation/silicord/discordratelimitscope/global/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L10)

## DiscordRateLimitScope.init(rawValue:)

```swift
init?(rawValue: String)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordratelimitscope/init%28rawvalue%3A%29/)

## DiscordRateLimitScope.shared

```swift
case shared
```

A limit shared by callers accessing the resource.

[DocC](/reference/v0.5.0/documentation/silicord/discordratelimitscope/shared/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L8)

## DiscordRateLimitScope.user

```swift
case user
```

A limit for the authenticated bot.

[DocC](/reference/v0.5.0/documentation/silicord/discordratelimitscope/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L6)
