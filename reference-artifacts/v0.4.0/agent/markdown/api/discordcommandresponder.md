# DiscordCommandResponder

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/)

## DiscordCommandResponder

```swift
struct DiscordCommandResponder
```

A response capability for a slash, user, or message command.

Copies share one acknowledgment state. Initial replies and deferrals are mutually exclusive.
The capability is valid only for its interaction and cannot outlive the response owner.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L71)

## DiscordCommandResponder.createFollowUp(_:visibility:allowedMentions:)

```swift
func createFollowUp(_ text: String, visibility: DiscordInteractionVisibility = .channel, allowedMentions: Set<DiscordMentionType> = []) async throws -> DiscordInteractionResponseMessage
```

Sends a follow-up message. A deferred original must be completed first.

Silicord does not retry a POST that may already have created the message.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/createfollowup%28_%3Avisibility%3Aallowedmentions%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L124)

## DiscordCommandResponder.deferReply(visibility:)

```swift
func deferReply(visibility: DiscordInteractionVisibility = .channel) async throws
```

Acknowledges the command with a loading state. Complete it using ``editOriginal(_:)``.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/deferreply%28visibility%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L93)

## DiscordCommandResponder.deleteFollowUp(_:)

```swift
func deleteFollowUp(_ id: MessageID) async throws
```

Deletes a follow-up, including an ephemeral one.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/deletefollowup%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L142)

## DiscordCommandResponder.deleteOriginal()

```swift
func deleteOriginal() async throws
```

Deletes the original response, including an ephemeral original.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/deleteoriginal%28%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L117)

## DiscordCommandResponder.editFollowUp(_:with:)

```swift
func editFollowUp(_ id: MessageID, with edit: DiscordMessageEdit) async throws -> DiscordInteractionResponseMessage
```

Edits a follow-up without changing its visibility.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/editfollowup%28_%3Awith%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L137)

## DiscordCommandResponder.editOriginal(_:)

```swift
func editOriginal(_ edit: DiscordMessageEdit) async throws -> DiscordInteractionResponseMessage
```

Edits the original response without changing its visibility.

After deferral, supply nonempty text to complete the loading message before creating follow-ups.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/editoriginal%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L109)

## DiscordCommandResponder.followUp(_:)

```swift
func followUp(_ id: MessageID) async throws -> DiscordInteractionResponseMessage
```

Retrieves a follow-up by the ID returned when Discord created it.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/followup%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L132)

## DiscordCommandResponder.original()

```swift
func original() async throws -> DiscordInteractionResponseMessage
```

Retrieves the original response, including when the initial reply's outcome is unknown.

A successful lookup does not prove which initial payload Discord accepted.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/original%28%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L102)

## DiscordCommandResponder.reply(_:visibility:allowedMentions:)

```swift
func reply(_ text: String, visibility: DiscordInteractionVisibility = .channel, allowedMentions: Set<DiscordMentionType> = []) async throws -> DiscordInteractionResponseMessage
```

Acknowledges the command with text and returns the resulting message.

An accepted reply stays acknowledged if decoding fails. Use ``original()``
to retrieve it instead of replying again.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandresponder/reply%28_%3Avisibility%3Aallowedmentions%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L84)
