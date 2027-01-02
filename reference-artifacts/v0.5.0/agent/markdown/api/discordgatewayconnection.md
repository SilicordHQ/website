# DiscordGatewayConnection

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayconnection/)

## DiscordGatewayConnection

```swift
actor DiscordGatewayConnection
```

A single-use, unsharded Discord v10 Gateway connection with automatic recovery.

Create one with `DiscordRESTClient.makeGatewayConnection(intents:)`. Retain
the connection while using it and call ``shutdown()`` to end its session.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayconnection/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L28)

## DiscordGatewayConnection.customMirror

```swift
nonisolated var customMirror: Mirror { get }
```

Reflection omits connection internals, including credentials.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayconnection/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L113)

## DiscordGatewayConnection.shutdown()

```swift
func shutdown() async
```

Permanently stops this connection and waits for its network work to finish.

A normal close (1000) invalidates the session. If recovery already closed
the socket, the session may persist until Discord expires it.
Safe to call before start or concurrently with another shutdown.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayconnection/shutdown%28%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L97)

## DiscordGatewayConnection.start()

```swift
func start() throws -> AsyncThrowingStream<DiscordGatewayEvent, any Error>
```

Starts the connection in the background and returns its single-consumer event stream.

Wait for `READY` to confirm authentication.
The stream delivers dispatches in receive order and retains the newest 256
when the consumer falls behind. Use ``DiscordGatewayEvent/droppedEvents(since:)``
to detect discarded events, including loss before the first delivery.
A slow, absent, or cancelled consumer does not stop the connection or affect Resume.
Events already buffered may still be read after shutdown or before a terminal error.
A second start throws, even after the first run has finished.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayconnection/start%28%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayConnection.swift#L49)
