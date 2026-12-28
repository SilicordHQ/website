---
title: REST
description: Read and modify Discord resources using Silicord's typed REST and low-level route APIs.
---

Use [one REST client per bot token](/concepts/#rest-and-gateway-do-different-jobs). Requests are authenticated as the bot. They do not require a Gateway connection or a running event consumer.

## Read-only example

Save this file as `Sources/MyBot/ReadTestChannel.swift` in the [consumer package](/installation/#add-silicord-to-your-package). It is the package's executable entry point, so remove any scaffolded `main.swift`. Export the bot token and test channel ID as described in [Discord bot setup](/bot-setup/#set-the-process-environment), and run `swift run MyBot` from the package directory. Expect the bot user ID and channel ID. This reads bot identity and channel metadata without writing to Discord.

```swift title="ReadTestChannel.swift"
import Darwin
import Foundation
import Silicord

@main
struct ReadTestChannel {
    static func main() async {
        let environment = ProcessInfo.processInfo.environment
        guard let token = environment["DISCORD_BOT_TOKEN"],
              let channelID = environment["DISCORD_TEST_CHANNEL_ID"].flatMap(ChannelID.init),
              channelID.rawValue != 0 else {
            print("Set DISCORD_BOT_TOKEN and DISCORD_TEST_CHANNEL_ID.")
            exit(EXIT_FAILURE)
        }

        do {
            let rest = try DiscordRESTClient(botToken: token)
            let bot = try await rest.currentUser()
            let channel = try await rest.channel(channelID)
            print("Bot: \(bot.id); channel: \(channel.id)")
        } catch let error as DiscordAPIError {
            print("Discord returned HTTP \(error.statusCode).")
            exit(EXIT_FAILURE)
        } catch {
            print("Could not read the test channel.")
            exit(EXIT_FAILURE)
        }
    }
}
```

## Messages and history

- `message(_:in:)` fetches one message. `messages(in:cursor:limit:)` fetches one newest-first page. To read older pages, use the last message ID as a `.before` cursor. Stop when the page is empty or when you have enough history. This is not an atomic snapshot.
- `createMessage(_:in:allowedMentions:)` sends plain text. By default it tells Discord not to parse mention categories. Opt in only to categories you intend to ping.
- `editMessage(_:in:with:)` accepts a `DiscordMessageEdit` for text, mention policy, and retained attachments. A patch can omit a field, explicitly send null where supported, or supply a value. An empty attachment array removes all attachments. Edits suppress mention parsing by default and do not upload new files. Discord decides whether the resulting message is valid and the bot is allowed to edit it.
- `deleteMessage(_:in:)` deletes one message. `bulkDeleteMessages(_:in:auditLogReason:)` is for guild channels. Silicord checks for 2 to 100 distinct IDs and rejects IDs older than two weeks by the local clock and their Snowflake timestamps. [Discord enforces the cutoff and `MANAGE_MESSAGES`](https://docs.discord.com/developers/resources/message#bulk-delete-messages), and is authoritative about channel eligibility and validity.

## Pins and pagination

`pinMessage(_:in:auditLogReason:)` and `unpinMessage(_:in:auditLogReason:)` change pins. Discord requires [`PIN_MESSAGES`](https://docs.discord.com/developers/resources/message#pin-message). Read current pins with `pinnedMessages(in:before:limit:)`. Pass the page's `nextCursor` unchanged as `before` and stop when it is nil. The cursor preserves the server's pin timestamp, not the creation date of the message. History and pins use different cursor types.

This helper reads at most two pages. Call it with an authenticated REST client and an accessible channel; Discord also requires message history access to return pins.

```swift
import Silicord

func firstTwoPinPages(
    rest: DiscordRESTClient, channel: ChannelID
) async throws -> [DiscordPinnedMessagePage] {
    let first = try await rest.pinnedMessages(in: channel, limit: 25)
    guard let next = first.nextCursor else { return [first] }
    return [first, try await rest.pinnedMessages(in: channel, before: next, limit: 25)]
}
```

## Reactions and custom emoji

Use `createReaction(_:to:in:)` and `deleteOwnReaction(_:from:in:)` for the bot's reactions. `deleteUserReaction` targets another user's reaction, and `deleteAllReactions` can clear one emoji or all reactions on a message. Use raw Unicode such as `.unicode("👍")`, or a custom emoji name and `EmojiID`; do not pass Discord message markup or percent-encoded text. `reactionUsers(for:on:in:type:after:limit:)` pages through normal or burst reactions. Keep the same emoji and reaction type and pass the last user ID as `after` to continue.

Guild and application emoji APIs both list, fetch, create, modify, and delete: start with `guildEmojis(in:)` or `applicationEmojis(in:)`. For upload, pass an already-encoded image as `DiscordEmojiImage`. The library accepts JPEG, PNG, GIF, WebP, or AVIF and enforces a nonempty file of at most 256 KiB. It does not inspect, resize, or transcode the image. See [Discord's emoji format and permission requirements](https://docs.discord.com/developers/resources/emoji). Guild emoji mutations can use role restrictions and optional audit-log reasons; application emoji updates can rename only. Guild emoji operations use a per-guild in-flight slot and cooldown because Discord's reported quota may be inaccurate.

## Application commands

Use `applicationCommands(for:)` with the **application ID** to list, fetch, upsert, edit, or delete commands in a guild or globally. The [command management guide](/guides/interactions/#manage-registered-commands) explains replacement semantics, permissions, and how to reconcile a deployment. REST registration does not execute handlers.

## Use a raw route when no typed helper exists

Use a documented Discord v10 endpoint, not an arbitrary URL. Build a `DiscordRoute` with fixed path components as `.literal`, dynamic values as `.parameter`, and top-level channel, guild, and webhook IDs as `.majorParameter` so the limiter can distinguish resources. Pass query values separately as query items. For JSON responses use `decode(_:method:from:body:)`; use `send(_:to:body:)` for raw data or endpoints that may return no body. Raw routes do not add the typed helpers' request validation or mention policy.

This read-only function uses the documented [Get Guild Channels endpoint](https://docs.discord.com/developers/resources/guild#get-guild-channels). It expects an authenticated REST client and the ID of a guild the bot can access. The DTO deliberately decodes only IDs.

```swift
import Silicord

struct GuildChannelSummary: Decodable {
    let id: ChannelID
}

func guildChannels(
    rest: DiscordRESTClient, guild: GuildID
) async throws -> [GuildChannelSummary] {
    let route = try DiscordRoute([
        .literal("guilds"),
        .majorParameter(guild.description),
        .literal("channels")
    ])
    return try await rest.decode([GuildChannelSummary].self, method: .get, from: route)
}
```

## Errors and rate limits

- Local validation can reject a malformed route, invalid body, or typed request before it is sent. It cannot prove permissions, resource availability, or that the server will accept the final payload.
- An unsuccessful HTTP response throws `DiscordAPIError`. Use its status and optional numeric code for diagnostics instead of logging request headers or full bodies. Check the token for `401` and the bot's access for `403`. After a `401` the ordinary REST client disables further requests; create a new client with valid credentials.
- The client queues requests using [Discord rate-limit information](https://docs.discord.com/developers/topics/rate-limits). It automatically retries at most twice, and only after an explicit `429` with usable timing and an eligible retry. If a limit persists, consult `retryAfter` and `rateLimitScope` when available. Local capacity can also produce `DiscordRESTError.overloaded`.
- Transport and decoding errors are distinct from HTTP rejection. A failed or cancelled request may have reached Discord, and a decode error can follow a successful write. Do not blindly reissue a mutation; read the affected resource when possible to reconcile its state.
