# Interaction responses

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

This page assumes you have [registered commands and bound their IDs](/reference/v0.5.0/markdown/guides/interactions.md#bind-and-run-commands). In v0.5.0, execution is Gateway-only. It supports slash, user, and message command responses and slash autocomplete, not component or modal responses.

## Acknowledge before doing slow work

Manual acknowledgment is the default. Await `reply(_:visibility:allowedMentions:)` for an immediate text response, `replyWithMessage(_:visibility:)` to include embeds, or `deferReply(visibility:)` before slow work. `.channel` is non-ephemeral and `.ephemeral` requests a response visible only to the invoking user. Discord is authoritative about actual visibility. Await the initial response before returning from the handler.

After deferring, complete the loading response **before** creating follow-ups. Call `editOriginal(_:)` with nonempty text, or use `editOriginalMessage(_:embeds:)` to supply text, embeds, or both. Fetch or delete the original with `original()` or `deleteOriginal()`. For text follow-ups, use `createFollowUp` and `editFollowUp`; for embeds, use `createFollowUpMessage` and `editFollowUpMessage`. Use `followUp` and `deleteFollowUp` with either kind. Edits preserve visibility, and new and edited messages disable mention parsing by default. See the [rich interaction example](/reference/v0.5.0/markdown/guides/rich-messages.md#reply-to-an-interaction).

If a handler should always defer, set the route's acknowledgment policy instead of calling `deferReply` inside it. Silicord reserves a worker and requires a confirmed defer before running the handler. This function returns a route to add to a `DiscordCommandRouter`. Register and bind it as in the [routing example](/reference/v0.5.0/markdown/guides/interactions.md#bind-and-run-commands). The sleep stands in for cancellable work.

```swift
import Silicord

func deferredStatusRoute() -> DiscordCommandRoute {
    let definition = DiscordApplicationCommandDefinition(
        .chatInput(description: .init("Check status after a short wait")),
        name: .init("silicord-later")
    )
    return .slash(definition, handlers: [
        .init(acknowledgment: .deferReply(visibility: .ephemeral)) { _, _, responder in
            try await Task.sleep(for: .milliseconds(250))
            _ = try await responder.editOriginal(.init(content: .value("Done.")))
        }
    ])
}
```

## Autocomplete is a separate response

Set `suggestions: .autocomplete` on a string, integer, or number argument, then attach a handler for that argument's canonical name on the exact slash path. The focused value is incomplete input, and other required fields can still be absent. The prepared router checks final choice, length, and range constraints on submission, not while the user is typing. [Discord does not restrict an autocomplete submission to the suggestions returned](https://docs.discord.com/developers/interactions/application-commands#application-command-option-object). Validate any business rule separately.

The autocomplete responder sends typed choices or `.empty`; it cannot send a message or defer. Add this route to a router to try string suggestions. The submitted value is handled by the separate slash callback.

```swift
import Silicord

func fruitRoute() -> DiscordCommandRoute {
    let option = DiscordCommandArgument(
        .string(suggestions: .autocomplete),
        name: .init("fruit"),
        description: .init("A fruit"),
        isRequired: true
    )
    let definition = DiscordApplicationCommandDefinition(
        .chatInput(description: .init("Echo a fruit"), options: .arguments([option])),
        name: .init("silicord-fruit")
    )

    return .slash(definition, handlers: [
        .init(autocomplete: ["fruit": { _, arguments, responder in
            guard case .string(let prefix) = arguments["fruit"] else {
                try await responder.respond(with: .empty)
                return
            }
            let values = ["apple", "apricot", "banana"]
                .filter { $0.hasPrefix(prefix.lowercased()) }
            try await responder.respond(with: .strings(
                values.map { .init(name: .init($0), value: $0) }
            ))
        }]) { _, arguments, responder in
            guard case .string(let fruit) = arguments["fruit"] else { return }
            _ = try await responder.reply("You chose \(fruit).", visibility: .ephemeral)
        }
    ])
}
```

## Deadlines and overload

[Discord requires an initial callback within three seconds and limits token use to fifteen minutes](https://docs.discord.com/developers/interactions/receiving-and-responding#responding-to-an-interaction). Silicord uses at most 2.25 seconds from monotonic frame receipt for the callback and 899.5 seconds for token use. The interaction creation time can shorten both. Queue time, rate-limit waits, and network transport consume the callback budget. Neither acknowledging nor replaying an interaction resets it.

Execution has bounded queues and workers for commands, autocomplete, and rejection attempts. By default it queues up to 32 commands and 8 autocomplete requests, uses four command workers and two autocomplete workers, and requires at least 750 ms of remaining callback budget to start a handler. `DiscordInteractionConfiguration` tunes these limits. Callback capacity is reserved separately from original and follow-up operations, but it does not bypass Discord rate limits.

Expired, invalid, and overloaded invocations do not run business logic. If time and rejection capacity remain, the runtime can attempt an ephemeral busy or error response, or empty autocomplete choices. Otherwise it reports a missed interaction. Larger queues do not extend deadlines. A handler error is isolated from the rest of the run; a fallback can complete a confirmed defer that is still loading. Initial callbacks are best effort even when the code is correct, because the request may be delayed, rejected, or lost, and malformed observations may have no usable response credential.

## Ambiguous outcomes and replay

The library reserves an initial callback before it sends HTTP. A proven pre-send failure can release that reservation while there is time left. If a request might have reached Discord, the server may already have accepted it even if the client lost the response. Neither the handler nor the fallback may send a second initial callback in that case. An original lookup can help inspect the state, but cannot prove which callback Discord accepted. A known HTTP success still counts as acknowledgment if the reply body cannot be decoded.

Treat `DiscordInteractionResponseError.outcomeUnknown` as uncertainty, not as rejection. Do not blindly retry a follow-up creation either: a second POST can create a duplicate if the first succeeded. Use a known message ID to inspect or edit an existing response and keep application-side effects safe to repeat independently of whether a callback was confirmed. Prefer sanitized diagnostic kinds and numeric error codes over logging raw responses.

Replay tracking uses **application ID and interaction ID**, not Gateway sequence. It survives a transient reconnect for retained identities. The default table keeps up to 4,096 identities with a 30-second window and rejects new identities when full rather than evicting unexpired entries. A retained response state also prevents redispatch of that identity. This is not durable deduplication or an exactly-once guarantee after expiry or process restart.

## Shutdown and responder lifetime

Cancellation, observer exit, and terminal Gateway shutdown close admission, discard queued credentials, revoke responders, and cancel and join workers. If another task calls `client.shutdown()`, also await the `withInteractions` task to wait for worker cleanup. A transient reconnect is not shutdown. Acknowledged responders remain scoped to the active run and token lifetime; do not assume a saved responder can still send after either ends. Handlers and observers must cooperate with cancellation, and detached tasks can outlive the scope. Ordinary REST remains usable.
