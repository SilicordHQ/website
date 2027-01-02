# Rich messages

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

Silicord v0.5.0 uses `DiscordMessageCreate` to send text, rich embeds, or both. Build embeds with the throwing `DiscordOutboundEmbed` initializer. A received `DiscordEmbed` is a read model, not a request body.

## Send and edit a channel message

Add this function to a target that imports Silicord. Call it with an authenticated REST client and an ordinary test text channel where the bot has **View Channel**, **Send Messages**, and **Embed Links**. It creates one message, replaces its embed, then clears the embed while leaving the text in place.

```swift
import Silicord

func postBuildStatus(
    rest: DiscordRESTClient, channel: ChannelID
) async throws -> DiscordMessage {
    let running = try DiscordOutboundEmbed(
        title: "Build status", color: 0xF5A623,
        fields: [.init(name: "State", value: "Running")]
    )
    let passed = try DiscordOutboundEmbed(
        title: "Build status", color: 0x248046,
        fields: [.init(name: "State", value: "Passed")]
    )

    let message = try await rest.createChannelMessage(
        .init(content: "Nightly build started.", embeds: [running]), in: channel
    )
    _ = try await rest.editChannelMessage(
        message.id, in: channel, embeds: .value([passed])
    )
    return try await rest.editChannelMessage(
        message.id, in: channel,
        with: .init(content: .value("Nightly build passed.")), embeds: .value([])
    )
}
```

Omit `content` when creating an embed-only message. On edits, `embeds: .omitted` keeps the existing embeds, `.value([embed])` replaces the entire list, and `.value([])` clears it. Use an empty array for clearing rather than relying on null behavior. If you clear an embed-only message, supply replacement text in the same edit so the result is not empty. Typed requests do not upload files. An edit can retain existing attachments by ID, and `retainedAttachments: .value([])` removes them all.

Typed creates and edits disable mention parsing by default. Keep that default when interpolating user input into message text. Specify only the mention categories you intend Discord to parse. For edits, omitting or nulling `allowedMentions` delegates to Discord's defaults, not the policy used to create the message.

## Reply to an interaction

For an immediate acknowledgment, call `responder.replyWithMessage(.init(embeds: [embed]), visibility: .ephemeral)` instead of deferring. If the handler does slow work, defer first and then complete the original. Add this route to a router and [register and bind it](/reference/v0.5.0/markdown/guides/interactions.md#bind-and-run-commands) in your test guild. Invoke `/silicord-build` to see an embed-only original followed by a separate status message:

```swift
import Silicord

func buildStatusRoute() -> DiscordCommandRoute {
    let definition = DiscordApplicationCommandDefinition(
        .chatInput(description: .init("Show the latest build status")),
        name: .init("silicord-build")
    )
    return .slash(definition, handlers: [
        .init { _, _, responder in
            try await responder.deferReply(visibility: .ephemeral)
            try await Task.sleep(for: .milliseconds(250))

            let status = try DiscordOutboundEmbed(title: "Build passed", color: 0x248046)
            _ = try await responder.editOriginalMessage(embeds: .value([status]))

            let details = try DiscordOutboundEmbed(
                title: "Test summary", description: "All checks passed."
            )
            _ = try await responder.createFollowUpMessage(
                .init(embeds: [details]), visibility: .ephemeral
            )
        }
    ])
}
```

The deferred original must be completed with nonempty text or at least one embed before creating a follow-up. A follow-up requests its own visibility; the original's edit keeps the visibility chosen at deferral. Use `editFollowUpMessage(_:with:embeds:)` with the returned `message.id` to replace or clear a follow-up's embeds without changing its visibility. See [interaction deadlines and uncertain outcomes](/reference/v0.5.0/markdown/guides/interaction-responses.md#deadlines-and-overload) before retrying any response.

## Validate before sending

- Creates require nonempty text or at least one embed. Supplied message text can contain up to 2,000 Unicode scalars.
- The embed initializer checks per-field constraints. A message may contain up to 10 embeds with at most 6,000 Unicode scalars across their titles, descriptions, fields, footer text, and author names. Leading and trailing whitespace in each embed text field is excluded from the count but left in the encoded text. Call `DiscordOutboundEmbed.validate(_:)` on the full array if you assemble a custom payload. The typed rich message APIs check it for you.
- Local length or shape failures in the rich APIs throw `DiscordMessageContentError` or `DiscordOutboundEmbed.ValidationError` before the request is sent. Discord still checks permissions, URL validity, the resulting message after an edit, and the size of the encoded request.
- In [release verification](https://github.com/SilicordHQ/silicord/blob/v0.5.0/Docs/ReleaseVerification.md#scoped-live-results), Discord rejected one multibyte-heavy payload at the 6,000-scalar boundary with HTTP 413 (code `40005`); a smaller encoding at the same scalar count succeeded. Reduce the payload rather than retrying it unchanged. Inspect `DiscordAPIError.statusCode` and `code` for REST, or `DiscordInteractionResponseError.rejected(statusCode:code:)` for interactions.

## Read rich fields on a received message

`DiscordMessage` exposes typed `embeds`, `attachments`, and optional `flags` in REST results, Gateway `MESSAGE_CREATE`, and the `message` inside an interaction response. Unknown embed types and message flag bits are preserved. Attachment metadata is decoded without downloading files. Empty arrays can mean Discord withheld the fields, and a nil `flags` value means no flags were supplied. [Gateway `MESSAGE_UPDATE`](/reference/v0.5.0/markdown/guides/gateway.md#partial-and-unknown-payloads) still uses partial fields rather than the full message model.
