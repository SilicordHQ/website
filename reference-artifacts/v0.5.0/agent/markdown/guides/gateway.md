# Gateway

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

Silicord v0.5.0 connects to Discord Gateway v10 through one unsharded WebSocket using uncompressed JSON. It does not support session persistence, compression, ETF, sharding, or voice. For ownership differences between `withEvents`, `start()`, and `withInteractions`, see [Core concepts](/reference/v0.5.0/markdown/guides/concepts.md#choose-one-gateway-owner).

## Select intents

`DiscordGatewayIntents` is an option set. Request only the events your bot needs. These are the intents relevant to Silicord's typed dispatches; see [Discord's intent list](https://docs.discord.com/developers/events/gateway#list-of-intents) for protocol details.

| What you need | Intents |
| --- | --- |
| Guild or direct message create, update, and delete | `.guildMessages` or `.directMessages` |
| Guild or direct reaction changes | `.guildMessageReactions` or `.directMessageReactions` |
| Channel pin updates | `.guilds` in guild channels; `.directMessages` in direct messages |
| Guild, channel, role, and thread lifecycle and thread sync | `.guilds` |
| Guild member lifecycle and other users’ thread membership changes | Privileged `.guildMembers`; also request `.guilds` for thread events |
| Guild emoji updates | `.guildExpressions` |
| Message content outside Discord's exceptions | `.messageContent` in addition to the relevant event intent; the privileged intent must be configured and approved if required |

Requesting a bit does not make an event body fully populated. Discord can omit or restrict content fields even when a message event arrives. If only IDs or metadata are needed, do not request the Message Content Intent.

## Startup, READY, and reconnect

The client discovers the endpoint and session-start budget with authenticated `GET /gateway/bot`. Starting returns a stream before Discord sends READY. A `.ready` dispatch means a fresh Identify established a session; it exposes the bot account, application ID, API version, and guild IDs, not session credentials. Those guild IDs do not mean all guild state has been delivered.

Silicord sends heartbeats with the latest received sequence and attempts Resume on resumable disconnects, including a missed heartbeat acknowledgment. A `.resumed` dispatch marks the end of replay for the existing session. A non-resumable session requires fresh Identify. The client backs off on repeated failures and stops after 12 consecutive failures without sustained health. Session-start coordination is per REST client, not a cross-process lock. See [Discord's connection lifecycle](https://docs.discord.com/developers/events/gateway#connection-lifecycle).

## Observe message creation

Add this function to a target that imports Silicord. Call it with a configured bot token and guild text channel ID from an async task that you own and can cancel. It observes new message IDs in that channel without reading content or sending messages. Cancel and await the task when finished; the scoped call handles Gateway shutdown. To run it after the ping bot, stop the ping bot first.

```swift
import Silicord

func observeMessages(token: String, channel: ChannelID) async throws {
    let client = try DiscordClient(botToken: token, intents: [.guildMessages])
    try await client.withEvents { events in
        var previous: DiscordGatewayEvent?

        for try await event in events {
            try Task.checkCancellation()
            let dropped = event.droppedEvents(since: previous)
            if dropped > 0 {
                print("Missed \(dropped) local Gateway dispatches.")
            }
            previous = event

            switch event.payload {
            case .ready:
                print("Gateway session established.")
            case .messageCreate(let received) where received.message.channelID == channel:
                print("New message: \(received.message.id)")
            case .malformed:
                print("Could not decode Gateway dispatch \(event.sequence).")
            default:
                break
            }
        }
    }
}
```

`.messageCreate` exposes a full `DiscordMessage`, including the [rich fields Discord supplies](/reference/v0.5.0/markdown/guides/rich-messages.md#read-rich-fields-on-a-received-message). Other typed message dispatches are `.messageUpdate`, `.messageDelete`, and `.messageDeleteBulk`. See [the partial edit example](/reference/v0.5.0/markdown/guides/examples.md#observe-a-partial-message-edit) to inspect an update without treating it as a full message.

A reaction can produce `.messageReactionAdd`, `.messageReactionRemove`, `.messageReactionRemoveAll`, or `.messageReactionRemoveEmoji`. Add and remove payloads preserve the numeric reaction type and, when present, burst metadata. A reaction emoji is not necessarily a full custom emoji resource: Unicode has no ID and a custom emoji name can be missing.

## Guild resource dispatches

v0.4.0 added these 18 cases to `DiscordGatewayEvent.Payload`:

| Resource | Cases |
| --- | --- |
| Guild | `.guildCreate`, `.guildUpdate`, `.guildDelete` |
| Channel | `.channelCreate`, `.channelUpdate`, `.channelDelete` |
| Role | `.guildRoleCreate`, `.guildRoleUpdate`, `.guildRoleDelete` |
| Guild member | `.guildMemberAdd`, `.guildMemberUpdate`, `.guildMemberRemove` |
| Thread | `.threadCreate`, `.threadUpdate`, `.threadDelete`, `.threadListSync`, `.threadMemberUpdate`, `.threadMembersUpdate` |

If upgrading from before v0.4.0, update exhaustive switches and move these event names out of `.unknown` handlers. v0.5.0 adds no payload cases. Configure and obtain approval for Guild Members when required before requesting it. Discord can send the bot's own guild member update without that intent. Without it, thread membership changes reported by `.threadMembersUpdate` are limited to the bot.

`.guildCreate` can indicate either availability or a temporary outage. Check `.guildDelete`'s disposition to distinguish unavailable from removed. A guild snapshot can omit collections, nested resources can lack a guild ID, and a member or channel update can carry only partial data. Do not replace previously known collections with an empty array just because they were omitted. In `.threadListSync`, omitted channel IDs mean guild-wide scope; supplied IDs limit which parent channels the sync covers. Thread member counts and lists must not be treated as a complete guild roster. Silicord does not cache resources or automatically request missing member data. Use [REST](/reference/v0.5.0/markdown/guides/guild-resources.md) to reconcile accessible state when needed.

## Partial and unknown payloads

`MESSAGE_UPDATE` gives a partial `DiscordGatewayMessageUpdate`. Only the message and channel IDs are required. Use nil for omission on ordinary optional fields and preserve actual values such as empty arrays or `false`. Nullable edit timestamp and referenced message fields use `DiscordGatewayField`: `.omitted` leaves the field alone, `.null` indicates an explicit null, and `.value` supplies a value. Pin updates also distinguish omission from null for the last pin timestamp. An empty content value alone does not prove someone deleted the text; [Discord can withhold message content](https://docs.discord.com/developers/events/gateway#message-content-intent). The update's own embeds and attachments remain optional arrays of `DiscordGatewayObject`, and its flags remain optional raw bits.

An unsupported dispatch preserves its name and sequence in `.unknown`. Its optional body can be decoded when the original JSON envelope is at most 64 KiB. A valid dispatch whose known body cannot be decoded appears as `.malformed`; the sequence still advances. Treat it as missing data, not evidence that the resource did not change. `INTERACTION_CREATE` is the exception to raw fallback: even malformed or unsupported interaction variants produce [token-free typed observations](/reference/v0.5.0/markdown/guides/interactions.md#observe-interactions-without-executing-them).

## Detect event loss

The single-consumer stream holds the newest 256 dispatches in receive order and drops the oldest when filled. Before filtering, call `droppedEvents(since:)` with nil for the first event and the previous consumed event from that stream thereafter. This detects local loss even before the first event you see. `sessionIndex` changes on every fresh READY, even if READY itself was dropped; replay and RESUMED keep the same index.

Resume can replay events missed at the socket. It cannot recover events dropped from your local buffer. On a detected gap, malformed event relevant to your state, or unexpected fresh session, invalidate dependent state and reload it from an authoritative source such as REST. Events already buffered may drain before iteration ends or throws, so do not interpret the presence of an event as proof the socket is still open.

With manual ownership, await `shutdown()` even when iteration fails. Scoped ownership is usually simpler and does not make slow or noncooperative consumer code cancellable by force. Shutdown does not invalidate the ordinary REST client.
