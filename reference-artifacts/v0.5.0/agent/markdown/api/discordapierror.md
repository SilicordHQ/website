# DiscordAPIError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapierror/)

## DiscordAPIError

```swift
struct DiscordAPIError
```

A non-successful HTTP response from Discord or its edge.

[DocC](/reference/v0.5.0/documentation/silicord/discordapierror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L14)

## DiscordAPIError.code

```swift
let code: Int?
```

Discord's numeric error code, when present.

[DocC](/reference/v0.5.0/documentation/silicord/discordapierror/code/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L18)

## DiscordAPIError.debugDescription

```swift
var debugDescription: String { get }
```

A status summary that omits server-provided text.

[DocC](/reference/v0.5.0/documentation/silicord/discordapierror/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L33)

## DiscordAPIError.description

```swift
var description: String { get }
```

A status summary that omits server-provided text.

[DocC](/reference/v0.5.0/documentation/silicord/discordapierror/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L27)

## DiscordAPIError.message

```swift
let message: String?
```

Discord's message, when present and not echoing the bot token.

[DocC](/reference/v0.5.0/documentation/silicord/discordapierror/message/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L20)

## DiscordAPIError.rateLimitScope

```swift
let rateLimitScope: DiscordRateLimitScope?
```

The recognized scope of an HTTP 429 response, when available.

[DocC](/reference/v0.5.0/documentation/silicord/discordapierror/ratelimitscope/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L24)

## DiscordAPIError.retryAfter

```swift
let retryAfter: Double?
```

The usable retry delay in seconds from an HTTP 429 response, when available.

[DocC](/reference/v0.5.0/documentation/silicord/discordapierror/retryafter/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L22)

## DiscordAPIError.statusCode

```swift
let statusCode: Int
```

The HTTP status code.

[DocC](/reference/v0.5.0/documentation/silicord/discordapierror/statuscode/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L16)
