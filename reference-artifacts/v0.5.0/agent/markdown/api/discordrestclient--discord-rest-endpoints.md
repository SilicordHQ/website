# DiscordRESTClient: DiscordRESTEndpoints

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/)

## DiscordRESTClient.bulkDeleteMessages(_:in:auditLogReason:)

```swift
func bulkDeleteMessages(_ ids: [MessageID], in channel: ChannelID, auditLogReason: String? = nil) async throws
```

Deletes 2...100 distinct messages in a guild channel.

IDs older than two weeks by the local clock are rejected before sending.
Discord enforces its own cutoff and the Manage Messages permission.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/bulkdeletemessages%28_%3Ain%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L105)

## DiscordRESTClient.createChannelMessage(_:in:)

```swift
func createChannelMessage(_ message: DiscordMessageCreate, in channel: ChannelID) async throws -> DiscordMessage
```

Creates a channel message with text, rich embeds, or both. Does not upload files.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/createchannelmessage%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L54)

## DiscordRESTClient.createMessage(_:in:allowedMentions:)

```swift
func createMessage(_ content: String, in channel: ChannelID, allowedMentions: Set<DiscordMentionType> = []) async throws -> DiscordMessage
```

Creates a plain-text message without altering the supplied content.

By default Discord is told not to parse any mention categories. Opt in only
to categories you want Discord to parse. Discord still applies permissions.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/createmessage%28_%3Ain%3Aallowedmentions%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L47)

## DiscordRESTClient.currentUser()

```swift
func currentUser() async throws -> DiscordUser
```

Fetches the user authenticated by this client's bot token.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/currentuser%28%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L23)

## DiscordRESTClient.deleteMessage(_:in:)

```swift
func deleteMessage(_ id: MessageID, in channel: ChannelID) async throws
```

Deletes one message by ID, accepting Discord's empty success response.

Deleting another author's message in a guild channel requires Manage Messages.
Non-successful responses, including Unknown Message, throw ``DiscordAPIError``.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deletemessage%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L38)

## DiscordRESTClient.editChannelMessage(_:in:with:embeds:)

```swift
func editChannelMessage(_ id: MessageID, in channel: ChannelID, with edit: DiscordMessageEdit = .init(), embeds: DiscordMessageEditField<[DiscordOutboundEmbed]>) async throws -> DiscordMessage
```

Edits a channel message, including its complete embed list, without uploading files.

Use `.omitted` to leave embeds unchanged and `.value([])` to remove them.
Discord determines whether the resulting message is valid.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/editchannelmessage%28_%3Ain%3Awith%3Aembeds%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L91)

## DiscordRESTClient.editMessage(_:in:with:)

```swift
func editMessage(_ id: MessageID, in channel: ChannelID, with edit: DiscordMessageEdit) async throws -> DiscordMessage
```

Edits a message's text, mention policy, or retained attachments.

Discord determines whether the bot can edit the message and whether the
resulting message is valid. New file uploads are not supported here.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/editmessage%28_%3Ain%3Awith%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L81)

## DiscordRESTClient.message(_:in:)

```swift
func message(_ id: MessageID, in channel: ChannelID) async throws -> DiscordMessage
```

Fetches one message from the given channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/message%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L29)

## DiscordRESTClient.messages(in:cursor:limit:)

```swift
func messages(in channel: ChannelID, cursor: DiscordMessageCursor? = nil, limit: Int? = nil) async throws -> [DiscordMessage]
```

Lists one page of messages, newest first. Discord defaults to 50 messages.

For older history, pass the last message's ID as a `.before` cursor on
the next call. For newer messages, use the first ID as an `.after` cursor.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/messages%28in%3Acursor%3Alimit%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L65)

## DiscordRESTClient.pinMessage(_:in:auditLogReason:)

```swift
func pinMessage(_ id: MessageID, in channel: ChannelID, auditLogReason: String? = nil) async throws
```

Pins a message. Discord enforces the Pin Messages permission.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/pinmessage%28_%3Ain%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L114)

## DiscordRESTClient.pinnedMessages(in:before:limit:)

```swift
func pinnedMessages(in channel: ChannelID, before: DiscordPinCursor? = nil, limit: Int? = nil) async throws -> DiscordPinnedMessagePage
```

Lists one page of pins. Discord defaults to 50.

Pass the page's next cursor as `before` to continue.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/pinnedmessages%28in%3Abefore%3Alimit%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L128)

## DiscordRESTClient.unpinMessage(_:in:auditLogReason:)

```swift
func unpinMessage(_ id: MessageID, in channel: ChannelID, auditLogReason: String? = nil) async throws
```

Unpins a message. Discord enforces the Pin Messages permission.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/unpinmessage%28_%3Ain%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L120)
