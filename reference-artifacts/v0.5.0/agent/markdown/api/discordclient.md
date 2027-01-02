# DiscordClient

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordclient/)

## DiscordClient

```swift
struct DiscordClient
```

A bot client that combines one REST client with one Gateway connection.

The Gateway uses the same credentials and REST rate-limit state as ``rest``.
To reconnect after shutdown, create another client using the same REST client.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/DiscordClient.swift#L5)

## DiscordClient.gateway

```swift
let gateway: DiscordGatewayConnection
```

The underlying connection, including its low-level lifecycle API.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/gateway/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/DiscordClient.swift#L9)

## DiscordClient.init(botToken:intents:)

```swift
init(botToken: String, intents: DiscordGatewayIntents) throws
```

Creates a bot client. No network activity starts until an operation is invoked.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/init%28bottoken%3Aintents%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/DiscordClient.swift#L12)

## DiscordClient.init(rest:intents:)

```swift
init(rest: DiscordRESTClient, intents: DiscordGatewayIntents)
```

Reuses an existing REST client without creating new transport state.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/init%28rest%3Aintents%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/DiscordClient.swift#L17)

## DiscordClient.rest

```swift
let rest: DiscordRESTClient
```

The authenticated client for HTTP operations.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/rest/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/DiscordClient.swift#L7)

## DiscordClient.shutdown()

```swift
func shutdown() async
```

Stops the Gateway and waits for socket and retry work to finish. Safe to repeat.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/shutdown%28%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/DiscordClient.swift#L56)

## DiscordClient.start()

```swift
func start() async throws -> AsyncThrowingStream<DiscordGatewayEvent, any Error>
```

Starts the Gateway and returns its single-consumer stream without waiting for READY.

Events pass through unchanged. Call ``shutdown()`` even if iteration ends,
fails, or is cancelled.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/start%28%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/DiscordClient.swift#L30)

## DiscordClient.withEvents(_:)

```swift
func withEvents<Value>(_ consume: @Sendable (AsyncThrowingStream<DiscordGatewayEvent, any Error>) async throws -> Value) async throws -> Value where Value : Sendable
```

Runs a single event consumer and shuts down the Gateway before returning or throwing.

The body runs in the caller's task and must cooperate with cancellation. Errors
from start or the body propagate unchanged. If a cancelled body returns normally,
this method throws CancellationError. REST remains usable after shutdown.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/withevents%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/DiscordClient.swift#L39)

## DiscordClient.withInteractions(_:configuration:observe:)

```swift
func withInteractions(_ handlers: DiscordInteractionHandlers, configuration: DiscordInteractionConfiguration = .init(), observe: (@Sendable (DiscordInteractionSession) async throws -> Void)? = nil) async throws
```

Runs typed Gateway interaction handlers independently of public event consumption.

This is an alternative to `start()` and `withEvents`, not a second consumer.
Without an observer it runs until cancelled, shut down, or the Gateway fails.
If supplied, the observer may read either stream; returning or throwing ends the
run. Terminal Gateway errors and observer errors propagate; handler failures
are isolated and reported as sanitized diagnostics.

Callers must cooperate with cancellation. This method joins the observer and
workers before returning; noncooperative user code can delay that return.
Ordinary REST remains usable and the Gateway connection cannot be restarted.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/withinteractions%28_%3Aconfiguration%3Aobserve%3A%29-4ecdp/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordClient+Interactions.swift#L13)

## DiscordClient.withInteractions(_:configuration:observe:)

```swift
func withInteractions(_ router: DiscordPreparedCommandRouter, configuration: DiscordInteractionConfiguration = .init(), observe: (@Sendable (DiscordInteractionSession) async throws -> Void)? = nil) async throws
```

Runs a prepared command router without registering or fetching any commands.

See the typed-handler overload for observation, cancellation, and shutdown behavior.

[DocC](/reference/v0.5.0/documentation/silicord/discordclient/withinteractions%28_%3Aconfiguration%3Aobserve%3A%29-5bsh/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordClient+Interactions.swift#L24)
