# DiscordRESTClient

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/)

## DiscordRESTClient

```swift
final class DiscordRESTClient
```

An authenticated, rate-limited client for the Discord v10 HTTP API.

Reuse one client for all requests made with a bot token in the process. Limits
and invalid-request accounting are local to this client, not shared across processes.
Only explicit HTTP 429 responses with usable timing are retried automatically.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTClient.swift#L8)

## DiscordRESTClient.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits all client internals, including credentials.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTClient.swift#L176)

## DiscordRESTClient.debugDescription

```swift
var debugDescription: String { get }
```

A description that does not disclose credentials.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTClient.swift#L173)

## DiscordRESTClient.decode(_:method:from:body:)

```swift
func decode<Response>(_ type: Response.Type, method: DiscordHTTPMethod, from route: DiscordRoute, body: DiscordRequestBody? = nil) async throws -> Response where Response : Decodable
```

Sends a request and decodes a nonempty JSON response.

Use ``send(_:to:body:)`` for endpoints that may return no body.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/decode%28_%3Amethod%3Afrom%3Abody%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTClient.swift#L146)

## DiscordRESTClient.description

```swift
var description: String { get }
```

A description that does not disclose credentials.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTClient.swift#L170)

## DiscordRESTClient.init(botToken:)

```swift
convenience init(botToken: String) throws
```

Creates a client with a bot token, without the `Bot ` prefix.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/init%28bottoken%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTClient.swift#L17)

## DiscordRESTClient.makeGatewayConnection(intents:)

```swift
func makeGatewayConnection(intents: UInt64) -> DiscordGatewayConnection
```

Creates a Gateway connection with an explicit raw intent bitmask.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/makegatewayconnection%28intents%3A%29-2rttj/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTClient.swift#L43)

## DiscordRESTClient.makeGatewayConnection(intents:)

```swift
func makeGatewayConnection(intents: DiscordGatewayIntents) -> DiscordGatewayConnection
```

Creates an unsharded Gateway connection using this client's bot token and REST transport.

Pass the bitwise union of the Gateway intents the bot needs. Only one connection
from this client can run at a time. Use one REST client per token and do not run
competing Gateway clients for the same bot.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/makegatewayconnection%28intents%3A%29-5lk7w/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTClient.swift#L38)

## DiscordRESTClient.send(_:to:body:)

```swift
func send(_ method: DiscordHTTPMethod, to route: DiscordRoute, body: DiscordRequestBody? = nil) async throws -> Data
```

Sends an authenticated request and returns the bytes of a successful response.

An empty successful response returns empty data. Non-successful statuses
throw ``DiscordAPIError``. Cancellation throws `CancellationError`.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/send%28_%3Ato%3Abody%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTClient.swift#L65)
