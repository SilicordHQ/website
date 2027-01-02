# Core concepts

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

## REST and Gateway do different jobs

`DiscordRESTClient` sends HTTP requests to read or change Discord resources. Give it the raw bot token; the library adds Discord's [bot authorization scheme](https://docs.discord.com/developers/reference#authentication). It does not authenticate as a user. Use one REST client per bot token to share rate-limit state across operations. Coordination does not extend to other REST client instances or processes.

`DiscordClient` combines a REST client (`client.rest`) and one Gateway connection (`client.gateway`). Creating it does not make a network request. The Gateway discovers its endpoint through the same REST client, then receives dispatches over a WebSocket. If you only need HTTP, use a REST client alone. An interaction responder is a separate, short-lived capability that uses the interaction token, not the ordinary bot REST authorization or rate-limit state.

## IDs and resources

Silicord represents Discord's [Snowflake IDs](https://docs.discord.com/developers/reference#snowflakes) as typed values. A `ChannelID` and a `GuildID` may both start as decimal strings, but Swift prevents passing one where the other is required. Parse configuration with the appropriate failable initializer, such as `ChannelID(string)`; parsing does not verify that a resource exists or that the bot can access it. An `ApplicationID` identifies an app, whereas the bot account's ID is a `UserID`.

Typed resources reflect the data Discord supplied. A `DiscordMessage` fetched over REST can contain typed embeds, attachment metadata, and flags, but is not interchangeable with a `DiscordGatewayMessageUpdate`. In an update, omitted, null, and empty fields may mean different things. [Handle partial payloads](/reference/v0.5.0/markdown/guides/gateway.md#partial-and-unknown-payloads) before updating a cache. For writes, use the separate [rich message request types](/reference/v0.5.0/markdown/guides/rich-messages.md).

## Choose one Gateway owner

| Entry point | Use it when | Who stops it |
| --- | --- | --- |
| `client.withEvents` | You observe events without executing interaction handlers. | The scope shuts down the Gateway on return, error, or cancellation. The consumer still has to cooperate with cancellation. |
| `client.withInteractions` | You execute interactions with typed handlers or a prepared router. | The scope stops the Gateway and joins cooperative workers and the optional observer. Returning from the observer ends the run. |
| `client.start()` | You explicitly own startup and shutdown. | Your code must await `client.shutdown()`, including after a stream error or cancellation. Ending iteration is not enough. |

Use one of these entry points per connection. A Gateway is single-use: after shutdown, create a new `DiscordClient(rest:intents:)` to reuse the still-usable REST client. One REST client admits only one active Gateway at a time; do not run competing clients with the same token.

Select only the [intents your bot needs](/reference/v0.5.0/markdown/guides/gateway.md#select-intents). Intents do not replace permissions. For ordinary event observation, the stream has one consumer and can drop buffered dispatches under load. It is not a durable queue. See [detecting event loss](/reference/v0.5.0/markdown/guides/gateway.md#detect-event-loss).

An `.interactionCreate` event is a token-free observation, not permission to respond. Use [interaction execution](/reference/v0.5.0/markdown/guides/interactions.md#bind-and-run-commands) for responders. Cancellation does not forcibly stop arbitrary user code: avoid detached work tied to a run and make handlers and observers respect cancellation.
