# Architecture

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

Silicord has three data paths: bot-authenticated HTTP requests, WebSocket event observations, and supervised interaction execution. `DiscordClient` gives the caller one `DiscordRESTClient` and one Gateway connection. Gateway discovery shares the bot's REST client; interaction responses do not.

## Data flow

- **REST:** Bot code → REST scheduler → Discord HTTP API. Gateway discovery uses this same path.
- **Gateway observation:** Discord WebSocket → dispatch decoding → bounded event stream → one consumer.
- **Interaction execution:** Discord WebSocket → private receipt → bounded admission and handler workers → scoped responder → Discord callback or webhook. The corresponding public event is a token-free observation, not the input to execution.

## How REST schedules requests

The scheduler initially identifies a request by method, route shape, and major resource ID. It learns Discord's bucket IDs from responses and shares limits between routes mapped to the same bucket for that resource. This is why a raw route must distinguish a major parameter from an ordinary ID. The scheduler also tracks a global cooldown and caps queued requests and tracked state. Cancellation removes queued waiters; an already transmitted request may still take effect.

Quota is updated from the response associated with a request in flight. A late reply does not move the active route binding back to an older bucket. Guild emoji operations use stricter per-guild serialization and cooldown rather than relying on ordinary quota headers. See [REST errors and rate limits](/reference/v0.5.0/markdown/guides/rest.md#errors-and-rate-limits) and the [tagged scheduler source](https://github.com/SilicordHQ/silicord/blob/v0.5.0/Sources/Silicord/REST/RESTRateLimiter.swift).

## How the Gateway keeps receiving events

The Gateway owns its WebSocket, heartbeat, and reconnection work. It attempts Resume with the last received sequence when possible and starts a fresh session with Identify when Resume is no longer usable. Discord's sequence belongs to the session. Silicord's local delivery index and session index let consumers distinguish a dropped local dispatch from a fresh session.

The typed stream keeps the newest dispatches rather than waiting for the consumer. That design lets socket work proceed when application code falls behind, but means consumers must [detect loss and refresh dependent state](/reference/v0.5.0/markdown/guides/gateway.md#detect-event-loss). Public event buffer loss is separate from interaction rejection. Receipt admission does not depend on reading the observation stream, and rejection does not remove the corresponding observation from that stream.

Guild resource dispatches decode on the observation path. They preserve omission and unavailable states rather than building an authoritative cache. REST reads are explicit, and a successful REST write does not wait for a matching dispatch. See [guild resource dispatches](/reference/v0.5.0/markdown/guides/gateway.md#guild-resource-dispatches).

## How interactions run

During `withInteractions`, private ingress timestamps a receipt before decoding finishes. A bounded handoff keeps handler work off the Gateway receive path. Admission checks the identity, time budget, and available capacity. The prepared router matches registered command IDs and canonical paths, then validates the invocation. Queues and workers for commands, autocomplete, and best-effort rejection responses keep one class of work from occupying every slot. A replay can be suppressed while its identity is retained, but this is not durable deduplication.

Handlers receive a scoped capability, not the raw token. Command responders reserve one initial callback and track its outcome; autocomplete responders can only return choices. Interaction HTTP scheduling reserves callback capacity separately from original and follow-up operations, and uses interaction credentials rather than the bot REST token. Queueing and transport still count toward the [acknowledgment deadline](/reference/v0.5.0/markdown/guides/interaction-responses.md#deadlines-and-overload).

Bot REST and interaction HTTP use the same release-versioned User-Agent and share validation for [rich message payloads](/reference/v0.5.0/markdown/guides/rich-messages.md), but do not share rate-limit state.

## Ownership and shutdown

The caller chooses [one Gateway owner](/reference/v0.5.0/markdown/guides/concepts.md#choose-one-gateway-owner). A temporary disconnect does not end the execution scope. Cancelling that scope, ending its observer, or reaching terminal Gateway shutdown closes admission, discards queued credentials, and revokes responders. Await `withInteractions` for worker cleanup; code that ignores cancellation can delay completion. Ordinary REST remains usable after the Gateway stops. A new connection needs a new Gateway instance.

This describes the implementation in v0.5.0, not a roadmap. See [support limits](/reference/v0.5.0/markdown/guides/releases.md#support-limits) before choosing it for another deployment model.
