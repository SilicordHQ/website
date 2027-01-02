# DiscordGatewayError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/)

## DiscordGatewayError

```swift
enum DiscordGatewayError
```

A Gateway failure that does not contain credentials, response bodies, or close reasons.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L5)

## DiscordGatewayError.alreadyUsed

```swift
case alreadyUsed
```

This connection was already started or shut down.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/alreadyused/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L7)

## DiscordGatewayError.connectionInUse

```swift
case connectionInUse
```

Another Gateway connection made with this REST client is running or shutting down.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/connectioninuse/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L9)

## DiscordGatewayError.discoveryRejected(statusCode:)

```swift
case discoveryRejected(statusCode: Int)
```

Discord rejected Gateway discovery with a non-retryable HTTP status.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/discoveryrejected%28statuscode%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L11)

## DiscordGatewayError.invalidAuthenticationPayload

```swift
case invalidAuthenticationPayload
```

The encoded Identify or Resume exceeds Discord’s payload limit or cannot be encoded.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/invalidauthenticationpayload/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L15)

## DiscordGatewayError.invalidDiscovery

```swift
case invalidDiscovery
```

The discovery response did not contain a usable Gateway URL and session-start limit.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/invaliddiscovery/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L13)

## DiscordGatewayError.retryLimitReached

```swift
case retryLimitReached
```

The connection failed too many times without a sustained healthy session.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/retrylimitreached/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L21)

## DiscordGatewayError.sessionStartLimit(retryAfter:)

```swift
case sessionStartLimit(retryAfter: Duration)
```

No Identify starts remain. Obtain a new connection after the indicated delay.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/sessionstartlimit%28retryafter%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L17)

## DiscordGatewayError.terminalClose(code:)

```swift
case terminalClose(code: Int)
```

The WebSocket closed with a code that should not be retried.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayerror/terminalclose%28code%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L19)
