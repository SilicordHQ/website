# DiscordRoute

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordroute/)

## DiscordRoute

```swift
struct DiscordRoute
```

A relative Discord API route with a rate-limit template and optional query items.

Use literals for fixed path components and parameters for varying components.
Mark top-level channel, guild, and webhook IDs as major parameters so Discord's
independent resource limits are scheduled separately. Do not put credentials in a route.

[DocC](/reference/v0.5.0/documentation/silicord/discordroute/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRoute.swift#L22)

## DiscordRoute.init(_:query:)

```swift
init(_ path: [Segment], query: [URLQueryItem] = []) throws
```

Builds a route from unescaped path components and query items.

Throws for missing or unsafe path components, including traversal components,
path separators, and control characters. The host and API version are fixed.

[DocC](/reference/v0.5.0/documentation/silicord/discordroute/init%28_%3Aquery%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRoute.swift#L47)

## DiscordRoute.Segment

```swift
enum Segment
```

A single unescaped path component.

[DocC](/reference/v0.5.0/documentation/silicord/discordroute/segment/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRoute.swift#L24)

## DiscordRoute.Segment.literal(_:)

```swift
case literal(String)
```

A fixed component, such as `"channels"` or `"messages"`.

[DocC](/reference/v0.5.0/documentation/silicord/discordroute/segment/literal%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRoute.swift#L26)

## DiscordRoute.Segment.majorParameter(_:)

```swift
case majorParameter(String)
```

A varying component that partitions a shared bucket, such as a channel ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordroute/segment/majorparameter%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRoute.swift#L30)

## DiscordRoute.Segment.parameter(_:)

```swift
case parameter(String)
```

A varying component that does not partition a shared bucket, such as a message ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordroute/segment/parameter%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRoute.swift#L28)
